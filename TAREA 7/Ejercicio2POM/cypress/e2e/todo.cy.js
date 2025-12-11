const TodoPage = require('../support/pages/TodoPage');

describe('TodoMVC - React - Tests con POM', () => {

  beforeEach(() => {
    TodoPage.navigate();
  });

  // 1. Crear tarea
  it('Debe crear una tarea correctamente', () => {
    TodoPage.addTodo('Estudiar Cypress');

    TodoPage.elements.todoItems()
      .should('have.length', 1)
      .first()
      .should('contain.text', 'Estudiar Cypress');
  });

  // 2. Marcar tarea como completada
  it('Debe marcar una tarea como completada', () => {
    TodoPage.addTodo('Leer documentación');

    TodoPage.completeTodo();

    TodoPage.elements.todoItems()
      .first()
      .should('have.class', 'completed');
  });

  // 3. Desmarcar tarea completada
  it('Debe desmarcar una tarea completada', () => {
    TodoPage.addTodo('Hacer ejercicio');

    TodoPage.completeTodo(); // completa
    TodoPage.completeTodo(); // desmarca

    TodoPage.elements.todoItems()
      .first()
      .should('not.have.class', 'completed');
  });


  // 5. Borrar tarea
  it('Debe eliminar una tarea correctamente', () => {
    TodoPage.addTodo('Eliminar esta');

    TodoPage.deleteTodo();

    TodoPage.elements.todoItems()
      .should('have.length', 0);
  });

  // 6. Filtrar tareas
  it('Debe filtrar tareas activas y completadas', () => {

  cy.get('.new-todo').type('Activa 1{enter}')
  cy.get('.new-todo').type('Activa 2{enter}')
  cy.get('.new-todo').type('Completada 1{enter}')

  // Completar la última tarea
  cy.get('.todo-list li').eq(2).find('.toggle').click()

  // Ir a completadas
  cy.contains('Completed').click()
  cy.get('.todo-list li.completed')
    .should('have.length', 1)
    .and('contain.text', 'Completada 1')

  // Ir a activas
  cy.contains('Active').click()
  cy.get('.todo-list li')
    .should('have.length', 2)
    .each(item => cy.wrap(item).should('not.have.class', 'completed'))

  // Volver a todas
  cy.contains('All').click({ force: true }) // <--- evita el timeout
})
})