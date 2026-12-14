const entryTitle = 'Test entry';
const editedTitle = 'Test entry edited';

const loginUser = (userEmail, userPassword) => {
  cy.visit('/signin');
  cy.get('#email').type(userEmail);
  cy.get('#password').type(userPassword, { log: false });
  cy.contains('button', 'Login').click();
};

describe('Portfolio', () => {
  it('shows the home page', () => {
    cy.visit('/');
    cy.get('nav').should('be.visible');
    cy.contains('a', 'Contact').should('be.visible');
    cy.contains('a', 'Login').should('be.visible');
    cy.screenshot('home');
  });

  it('asks logged out visitors to log in', () => {
    cy.visit('/education');
    cy.url().should('include', '/signin');
    cy.contains('h1', 'Login').should('be.visible');
  });

  it('shows an error for a wrong password', () => {
    cy.env(['adminEmail']).then(({ adminEmail }) => {
      loginUser(adminEmail, 'wrong-password');
    });
    cy.get('.error').should('contain', 'Invalid email or password');
    cy.screenshot('wrong-password');
  });

  it('lets the admin manage an entry', () => {
    cy.env(['adminEmail', 'adminPassword']).then(({ adminEmail, adminPassword }) => {
      loginUser(adminEmail, adminPassword);
    });
    cy.contains('(admin)').should('be.visible');
    cy.contains('a', 'Messages').should('be.visible');
    cy.screenshot('logged-in');

    cy.contains('a', 'Education').click();
    cy.url().should('include', '/education');

    cy.get('#title').type(entryTitle);
    cy.get('#completion').type('2026-12-13');
    cy.get('#description').type('Added by the test');
    cy.contains('button', 'Add').click();
    cy.contains('article', entryTitle).should('be.visible');
    cy.screenshot('added');

    cy.contains('article', entryTitle).within(() => {
      cy.contains('button', 'Edit').click();
    });
    cy.get('#title').clear().type(editedTitle);
    cy.contains('button', 'Update').click();
    cy.contains('article', editedTitle).should('be.visible');
    cy.screenshot('edited');

    cy.contains('article', editedTitle).within(() => {
      cy.contains('button', 'Delete').click();
    });
    cy.contains(editedTitle).should('not.exist');
    cy.screenshot('deleted');

    cy.contains('button', 'Logout').click();
    cy.contains('a', 'Login').should('be.visible');
  });
});
