// cypress/e2e/login_ui.cy.js
describe('Login UI - pruebas de caja negra', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra formulario de login inicialmente', () => {
    // Ajusta selectores si son diferentes
    cy.get('input[name="usuario"]').should('exist');
    cy.get('input[name="password"]').should('exist');
    cy.get('button[type="submit"]').should('exist');
  });

  it('no permite login con credenciales inválidas', () => {
    cy.get('input[name="usuario"]').clear().type('usuario_invalido');
    cy.get('input[name="password"]').clear().type('contraseña_invalida');
    cy.get('button[type="submit"]').click();

    // Ajusta el mensaje esperado
    cy.contains(/usuario|credencial|inválid/i).should('be.visible');
    // Asegurar que la URL sigue siendo la de login
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('permite login con credenciales válidas y redirige al dashboard', () => {
    const user = Cypress.env('adminUser') || 'admin';
    const pass = Cypress.env('adminPassword') || 'REEMPLAZAR_POR_PASSWORD';

    cy.get('input[name="usuario"]').clear().type(user);
    cy.get('input[name="password"]').clear().type(pass, { log: false }); // no mostrar en logs
    cy.get('button[type="submit"]').click();

    // esperar y comprobar redirección a /dashboard (ajusta si la ruta es distinta)
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
    // comprobar elementos visibles del dashboard
    cy.contains(/Bienvenido|Dashboard|Inicio/i).should('be.visible');
  });

  it('restringe acceso a rutas protegidas si no está autenticado', () => {
    // Intentar abrir una ruta que debería estar protegida
    cy.clearCookies();
    cy.visit('/dashboard', { failOnStatusCode: false });
    // Debería redirigir al login o mostrar 401/403 — ajusta según comportamiento
    cy.url().should('satisfy', (url) => url.includes('/login') || url === Cypress.config().baseUrl + '/');
  });

  it('logout invalida sesión y redirige al login', () => {
    // Loguearse primero (reusar UI)
    const user = Cypress.env('adminUser') || 'admin';
    const pass = Cypress.env('adminPassword') || 'REEMPLAZAR_POR_PASSWORD';
    cy.get('input[name="usuario"]').clear().type(user);
    cy.get('input[name="password"]').clear().type(pass, { log: false });
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');

    // Buscar botón de logout - ajusta selector
    cy.get('[data-testid="logout"], button.logout, a[href="/logout"]').first().click();

    // Comprobar redirección al login
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    cy.contains('Iniciar sesión').should('be.visible');
  });
});
