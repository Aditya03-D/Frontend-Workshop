# Part 2: The React To-Do List

Welcome to the main event! In this part, we will build a complete, interactive To-Do List application from scratch using React and Vite.

This file contains the **setup** instructions and the **goals** for each task. If you get stuck or want a step-by-step walkthrough, please open the `guide.md` file located in this same folder.

---

##  1. Project Setup (Do This First!)

We will use **Vite** (pronounced "veet"), a lightning-fast tool, to create our React project.

1.  Make sure you are in this directory (`part-2-react-todo-starter`) in your terminal.
    Create a **new folder** for your project and move into it:
    ```bash
    mkdir todo-app
    cd todo-app
    ```
    (You can name `todo-app` anything you like, but the rest of the instructions will assume this name.)

2.  Run the Vite creation command:
    ```bash
    npm create vite@latest
    ```
3.  Vite will ask you a few questions. Answer them *exactly* like this:
    * **Project name:** `.` (This single period means "use the current folder")
    * **Select a framework:** `React`
    * **Select a variant:** `JavaScript`
4.  Once it's done, Vite will have created all the project files. Now, install the dependencies:
    ```bash
    npm install
    ```
5.  Finally, start the development server to make sure it works:
    ```bash
    npm run dev
    ```

If you see the Vite + React page in your browser, you've successfully set up the project!

---

##  2. Pre-Task Cleanup

Let's clean up the demo content so we can start fresh.

1.  **`src/App.jsx`**: Delete *everything* inside and replace it with a basic heading:
    ```jsx
    export default function App() {
      return (
        <div>
          <h1>My To-Do List</h1>
        </div>
      )
    }
    ```
2.  **`src/App.css`**: Delete *everything* inside this file.
3.  **`src/index.css`**: Delete *everything* inside this file.
4.  **`src/assets/`**: Delete the `react.svg` file inside this folder.

Check your browser. It should now just show your title. **You are ready to begin.**

---

## 3. The Workshop Tasks

Your goal is to complete the following tasks in order. Try to solve them yourself first! If you need help, refer to `guide.md`.

###  Task 1: The Static Mockup (JSX)
**Goal:** Build the non-functional, "blueprint" of our app in `App.jsx`.
* Add a `<form>` with an `<input>` and a `<button>`.
* Add a `<ul>` and **hard-code** 2-3 `<li>` items (e.g., "Learn React").
* Add a `.completed` class in `index.css` and apply it to one `<li>` to see it work.

###  Task 2: Component-ize! (Components & Props)
**Goal:** Refactor the hard-coded `<li>`s into a reusable `<TodoItem />` component.
* Create a `MOCK_TODOS` array of objects (with `id`, `text`, `isCompleted`).
* Create a new file, `src/TodoItem.jsx`.
* This component should accept `text` and `isCompleted` as **props**.
* In `App.jsx`, use `.map()` on your `MOCK_TODOS` array to render a list of `<TodoItem />` components.

###  Task 3: Add State (`useState`)
**Goal:** Make the app interactive: add new todos and toggle their completion status.
* Import and use `useState` to store your `todos` list (using `MOCK_TODOS` as the initial value).
* Create another `useState` to control the text in your `<input>`.
* Create an `addTask` function to (immutably!) add a new todo to the state.
* Create a `toggleTodo` function to (immutably!) flip the `isCompleted` status of a todo.
* Pass the `toggleTodo` function as a prop to `<TodoItem />` and make the `<li>` clickable.

###  Task 4: Add Routing (React Router)
**Goal:** Use routes to filter your list between "All," "Active," and "Completed."
* Install `react-router-dom`.
* Configure `createBrowserRouter` in `src/main.jsx`.
* Turn `App.jsx` into the main "layout" component. It should keep all the state.
* Add a `<nav>` with `<Link>` components for `/`, `/active`, and `/completed`.
* Add an `<Outlet />` and pass your `todos` and `toggleTodo` function via its `context` prop.
* Create a new `src/TodoList.jsx` component that `useOutletContext()` and `useLocation()` to filter and render the correct list of todos.

###  Task 5: Add Side Effects (`useEffect`)
**Goal:** Make your todo list "persist" (save) by using the browser's `localStorage`.
* In `App.jsx`, modify your `todos` `useState` to use a "lazy initializer" function that tries to load data from `localStorage` first.
* Import and use `useEffect` to *save* the `todos` array to `localStorage` *every time the `todos` state changes*. (Hint: Don't forget the dependency array!)

---

## 🏆 Congratulations!

If you've completed all 5 tasks, you will have a complete, multi-page, persistent React application. Good luck!