// cypress/e2e/users.cy.js
describe('Gestion SUNAT - /dashboard/users - pruebas de caja negra', () => {
  const user = Cypress.env('adminUser') || 'admin';
  const pass = Cypress.env('adminPassword') || 'admin';
  const base = Cypress.config().baseUrl || 'https://gestionsunat.com';

  // ✅ Mantiene la sesión entre tests (Cypress >= 12)
  beforeEach(() => {
    cy.session([user, pass], () => {
      cy.visit('/', { failOnStatusCode: false });

      cy.get('body').then(($body) => {
        // Si estamos en login, iniciar sesión
        if ($body.find('input[id="username"], input[name="usuario"]').length) {
          cy.get('input[id="username"], input[name="usuario"]').first().clear().type(user);
          cy.get('input[id="password"], input[name="password"]').first().clear().type(pass, { log: false });
          cy.get('button[type="submit"], button:contains("Iniciar")').first().click();
        }
      });

      cy.url({ timeout: 15000 }).should('include', '/dashboard');
      cy.contains(/Administrador|Dashboard|Inicio/i, { timeout: 15000 }).should('be.visible');
    });
  });

  beforeEach(() => {
    // ✅ Luego visitar la página protegida
    cy.visit('/dashboard/users', { failOnStatusCode: false });

    // Esperar que se cargue algo representativo de la vista
    cy.url({ timeout: 15000 }).should('include', '/dashboard/users');
    cy.get('body').then(($body) => {
      if ($body.text().match(/Iniciar sesión|Login/i)) {
        throw new Error('No autenticado: la página redirigió al login');
      }
    });

    // Esperar contenedor principal o tabla
    cy.get('main, #main, .container, .content, .page-content', { timeout: 20000 })
      .should('exist');
  });

  it('debe permitir acceder al listado de usuarios (status y elementos principales)', () => {
    cy.url().should('include', '/dashboard/users');
    cy.get('table, [role="table"], .users-table, .table-responsive', { timeout: 10000 }).should('exist');
    cy.contains(/nombre|usuario|email|rol|acciones/i, { timeout: 10000 }).should('exist');
  });

  it('debe buscar/filtrar usuarios', () => {
    cy.get('input[placeholder*="Buscar"], input[name="search"], input#search', { timeout: 5000 })
      .first()
      .then(($input) => {
        if ($input.length) {
          cy.wrap($input).clear().type('admin{enter}');
          cy.get('table tbody tr', { timeout: 8000 }).should('exist');
          cy.contains(/admin|Administrador/i).should('exist');
        } else {
          cy.log('Campo de búsqueda no encontrado, omitiendo test');
        }
      });
  });

  it('debe abrir formulario de creación de usuario y validar campos', () => {
    cy.get('button, a')
      .contains(/crear usuario|nuevo|agregar/i, { matchCase: false })
      .first()
      .then(($btn) => {
        if (!$btn.length) {
          cy.log('⚠️ No se detectó botón para crear usuario; se omite test');
          return;
        }
  
        cy.wrap($btn).click({ force: true });
  
        // 🔹 Esperar que aparezca formulario o modal
        cy.get('form, .modal, .drawer', { timeout: 15000 })
          .should('exist')
          .then(($form) => {
            if (!$form.length) {
              cy.log('No apareció ningún formulario de creación; omitiendo test');
              return;
            }
  
            // 🔹 Espera breve adicional si el render tarda
            cy.wait(1000);
  
            const ts = Date.now().toString().slice(-5);
            const testUser = `testuser${ts}`;
  
            // Selectores ampliados
            const nameField = 'input[name*="fullName"], input[name*="fullName"], input[placeholder*="fullName"], input[id*="fullName"]';
            const usernameField = 'input[name*="usuario"], input[id*="username"], input[placeholder*="Usuario"]';
            const emailField = 'input[type="email"], input[name*="correo"], input[placeholder*="Email"]';
            const passField = 'input[type="password"], input[name*="clave"], input[placeholder*="Contraseña"]';
  
            // 🔹 Intentar escribir solo si los campos existen
            cy.get('body').then(($body) => {
              if ($body.find(nameField).length) {
                cy.get(nameField).first().clear().type('Usuario Prueba ' + ts);
              } else cy.log('⚠️ Campo "nombre" no encontrado');
  
              if ($body.find(usernameField).length) {
                cy.get(usernameField).first().clear().type(testUser);
              } else cy.log('⚠️ Campo "usuario" no encontrado');
  
              if ($body.find(emailField).length) {
                cy.get(emailField).first().clear().type(`test.${ts}@ejemplo.com`);
              } else cy.log('⚠️ Campo "email" no encontrado');
  
              if ($body.find(passField).length) {
                cy.get(passField).first().clear().type('Password123!');
              } else cy.log('⚠️ Campo "password" no encontrado');
            });
  
            // 🔹 Enviar el formulario si hay botón visible
            cy.get('form').first().within(() => {
              cy.get('button[type="submit"], button:contains("Guardar"), button:contains("Crear")')
                .first()
                .click({ force: true });
            });
  
            // 🔹 Esperar cierre y verificar aparición del usuario
            cy.get('.modal, .drawer, form[open]', { timeout: 10000 }).should('not.exist');
            cy.contains(testUser, { timeout: 10000 }).should('exist');
          });
      });
  });
  

  it('debe poder editar un usuario (si hay botón con icono de lápiz)', () => {
    // Asegurarse de que haya usuarios listados
    cy.get('table tbody tr', { timeout: 10000 }).should('exist');
  
    // Buscar el primer botón con ícono de lápiz
    cy.get('button:has(svg.lucide-pencil)', { timeout: 8000 })
      .first()
      .scrollIntoView()
      .click({ force: true });
  
    // Esperar a que se abra el modal o formulario
    cy.get('form, .modal, .ant-modal, [role="dialog"], [class*="drawer"]', { timeout: 15000 })
      .should('be.visible')
      .then(($form) => {
        const newName = 'Editado ' + Date.now().toString().slice(-4);
  
        // Campo de nombre (ajustado con variantes posibles)
        const nameField =
          'input[name*="name"], input[name*="nombre"], input[id*="name"], input[placeholder*="Nombre"], textarea[name*="name"]';
  
        // Intentar escribir en el campo de nombre
        cy.get('body').then(($body) => {
          if ($body.find(nameField).length) {
            cy.get(nameField).first().clear().type(newName);
          } else {
            cy.log('⚠️ No se encontró campo de nombre dentro del formulario');
          }
        });
  
        // Botón de guardar o actualizar
        cy.get('button, [role="button"]')
          .contains(/guardar|actualizar|save/i)
          .first()
          .click({ force: true });
  
        // Esperar que el modal se cierre
        cy.get('.modal, .ant-modal, [role="dialog"], [class*="drawer"]', { timeout: 10000 }).should('not.exist');
  
        // Confirmar que el nuevo nombre aparece en la tabla
        cy.contains(newName, { timeout: 10000 }).should('exist');
      });
  });
  

  it('debe rechazar acceso a /dashboard/users sin sesión', () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit('/dashboard/users', { failOnStatusCode: false });
    cy.url().should((url) => {
      expect(
        url.includes('/login') ||
        url === base + '/' ||
        url.includes('/signin') ||
        url.includes('/auth')
      ).to.be.true;
    });
  });
});
