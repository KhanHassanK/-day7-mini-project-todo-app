# Todo App (Mini Project)

## Project Description
A simple React Todo App built as part of a mini-project during internship learning.  
Users can add tasks, mark them as complete/incomplete, delete tasks, filter tasks, and see remaining tasks count.  

## Features Implemented
- Add new todos
- Display list of todos
- Mark todos as complete/incomplete (toggle)
- Delete todos
- Filter todos (All / Active / Completed)
- Display remaining task count

## How to Run the Project
1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/day7-mini-project-todo-app.git
2. Navigate to the project folder:
   ```bash
   cd day7-mini-project-todo-app
3. Install dependencies:
   ```bash
   npm install
4. Start the development server:
   ```bash
   npm start

## Technologies used
- React – For building interactive UI components
- JavaScript (ES6+) – Logic, state management, and event handling
- HTML & CSS – Layout and styling (used inline styles for components)

## Challenges Faced and Solutions
## Passing data between components:
Initially struggled with child-to-parent communication. 
### Solution: 
Lifted state to App.jsx and passed functions as props to child components (TodoForm, TodoItem, FilterButtons).
## Conditional rendering for empty todos:
Needed to display a message when no todos exist.
### Solution: 
Used a ternary operator inside TodoList.jsx to show “No tasks available” if the list is empty.
## Filtering todos by status:
Challenge in displaying All / Active / Completed todos correctly.
### Solution: 
Implemented a filter state and used .filter() method to generate filteredTodos before rendering.

## Toggle and delete logic:
Needed to update the UI immediately when tasks were toggled or deleted.
### Solution: 
Used map() and filter() on the todos array in state with setTodos to trigger re-renders.
