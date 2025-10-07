describe('Prueba de Horóscopo', () => {
    const baseUrl = 'https://lanacion.com.ar/';

    beforeEach(() => {
        cy.visit(baseUrl);
    });

    it('Ingreso a Signos', () => {
        // Hacer clic en el enlace que contiene "#" (ajusta el selector según el DOM real)
        cy.get('a[href*="#"]').first().click({ force: true });

        // Hacer clic en el enlace que contiene "lifestyle" (ajusta el selector según el DOM real)
        cy.get('a[href*="lifestyle"]').first().click({ force: true });

        // Hacer clic en el enlace que contiene "horóscopo" (ajusta el selector según el DOM real)
        cy.get('a[href*="horoscopo"]').first().click({ force: true });

        // Verificar que la URL contenga "/horoscopo"
        cy.url().should('include', '/horoscopo');
       
        cy.get('a[href*="piscis"]').first().click({ force: true });

        cy.wait(2000); // Espera 2 segundos (ajusta según sea necesario)

        cy.url().should('include', '/horoscopo/piscis');
    });
});

