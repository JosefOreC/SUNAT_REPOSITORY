describe('Login UI - pruebas de caja negra', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra formulario de login inicialmente', () => {
    cy.get('input[id="username"]').should('exist');
    cy.get('input[id="password"]').should('exist');
    cy.get('button[type="submit"]').should('exist');
  });

  it('no permite login con credenciales inválidas', () => {
    cy.get('input[id="username"]').clear().type('usuario_invalido');
    cy.get('input[id="password"]').clear().type('contraseña_invalida');
    cy.get('button[type="submit"]').click();

    cy.contains(/usuario|credencial|inválid/i).should('be.visible');
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('permite login con credenciales válidas y redirige al dashboard', () => {
    const user = Cypress.env('adminUser') || 'admin';
    const pass = Cypress.env('adminPassword') || 'admin';

    cy.get('input[id="username"]').clear().type(user);
    cy.get('input[id="password"]').clear().type(pass, { log: false });
    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 10000 }).should('include', '/dashboard');
    cy.contains(/Administrador Sistema|Dashboard|Bienvenido|Inicio/i).should('be.visible');
  });

  it('restringe acceso a rutas protegidas si no está autenticado', () => {
    cy.clearCookies();
    cy.visit('/dashboard', { failOnStatusCode: false });
    cy.url().should('satisfy', (url) => url.includes('/login') || url === Cypress.config().baseUrl + '/');
  });

  it('logout invalida sesión y redirige al login', () => {
    const user = Cypress.env('adminUser') || 'admin';
    const pass = Cypress.env('adminPassword') || 'admin';

    // Login primero
    cy.get('input[id="username"]').clear().type(user);
    cy.get('input[id="password"]').clear().type(pass, { log: false });
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');

    // 🔹 1. Clic en el botón del avatar (abre el menú dropdown)
    cy.get('button[data-slot="dropdown-menu-trigger"]').click({ force: true });

    // 🔹 2. Clic en el ítem "Cerrar sesión" o "Salir"
    cy.contains(/Cerrar sesión|Salir/i).click({ force: true });

    // 🔹 3. Validar redirección al login
    cy.url({ timeout: 10000 }).should('eq', Cypress.config().baseUrl + '/');
    cy.contains(/Iniciar sesión|Login/i).should('be.visible');
  });
});
