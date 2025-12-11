

class TodoPage {
  elements = {
    inputNewTodo: () => cy.get('.new-todo'),
    todoItems: () => cy.get('.todo-list li'),
    toggleCheckbox: (index = 0) =>
      cy.get('.todo-list li').eq(index).find('.toggle'),
    deleteButton: (index = 0) =>
      cy.get('.todo-list li').eq(index).find('button.destroy'),
    todoLabel: (index = 0) =>
      cy.get('.todo-list li').eq(index).find('label'),
    filterAll: () => cy.contains('All'),
    filterActive: () => cy.contains('Active'),
    filterCompleted: () => cy.contains('Completed')
  };

  navigate() {
    cy.visit('https://todomvc.com/examples/react/dist/');
  }

  addTodo(taskName) {
    this.elements.inputNewTodo().type(`${taskName}{enter}`);
  }

/*
editTodo(oldTask, newTask) {
  // Hacemos doble clic en el texto de la tarea
  cy.contains('li', oldTask)
    .find('label')
    .dblclick();

  // Buscamos el input de edición dentro del <li> con mayor timeout
  cy.get('li.editing input.edit', { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(`${newTask}{enter}`);
   
}


*/




  

  completeTodo(index = 0) {
    this.elements.toggleCheckbox(index).click();
  }

  deleteTodo(index = 0) {
    this.elements.todoItems().eq(index).trigger('mouseover');
    this.elements.deleteButton(index).click({ force: true });
  }

  filterCompleted() {
    this.elements.filterCompleted().click();
  }

  filterActive() {
    this.elements.filterActive().click();
  }

  filterAll() {
    this.elements.filterAll().click();
  }
}

module.exports = new TodoPage();

