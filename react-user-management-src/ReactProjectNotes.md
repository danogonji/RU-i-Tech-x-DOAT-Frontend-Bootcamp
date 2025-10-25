# RU i-Tech x DOAT Frontend Bootcamp  
## React Foundations — User Management App (Demo Project)

---

### Overview
This project was built as part of the **React Foundations** module during the RU i-Tech x DOAT Frontend Bootcamp.  
It introduces participants to **React fundamentals**, including project structure, components, props, and state management.  

The project demonstrates how **component-based development** and **data communication** work in a React application — modeled around a **User Management System** with simple CRUD-like functionality.  

---

### Project Architecture

```
ReactFoundations/
│
├── src/
│ ├── components/
│ │ ├── AddUserForm.jsx
│ │ ├── UserList.jsx
│ │ └── Navbar.jsx
│ │ └── Sidebar.jsx
│ │
│ ├── pages/
│ │ ├── Dashboard.jsx
│ │ 
│ │ 
│ │
│ ├── App.js
│ ├── App.css
│ ├── index.js
│
├── index.html
├── package.json

```

### Folder & File Descriptions

| Folder/File | Description |
|--------------|-------------|
| **src/** | Main source folder containing all application logic and components |
| **components/** | Contains reusable UI components such as forms, tables, and navigation |
| **AddUserForm.jsx** | Handles the form logic and state for adding new users |
| **UserTable.jsx** | Displays user data dynamically, allowing for interactivity (add/delete) |
| **Navbar.jsx** | A simple navigation component linking to the different pages |
| **pages/** | Contains top-level page components that make up different routes of the app |
| **Dashboard.jsx** | Landing page showing summary of users and overall interface |
| **Profile.jsx** | Displays user-specific information and allows profile updates |
| **Settings.jsx** | Allows user to toggle themes or set preferences |
| **App.jsx** | Root component — orchestrates all subcomponents and manages core logic/state |
| **App.css** | Contains global and component-level styling for the app |
| **main.jsx** | Renders the App component into the DOM (entry point) |

---

### Component Communication — *Props in Action*

In this project, **props** are used to enable communication between components:  

- **Parent → Child communication:**  
  The `App` component acts as the *parent*, holding the main **user state**.  
  It passes relevant data and event handlers (like `addUser` and `deleteUser`) down to the child components using **props**.  

- **Child → Parent interaction:**  
  - The **AddUserForm** component uses a prop (`onAddUser`) to send new user data *up* to the parent (`App`) when the form is submitted.  
  - The **UserTable** component uses a prop (`onDeleteUser`) to trigger deletion of users in the parent’s state.  

This demonstrates a **unidirectional data flow**, which is a core principle of React development.  

---

### Key Concepts Highlighted

- **Component-based Architecture:** The app is divided into small, reusable parts.  
- **Props:** Used for passing data between components in a clean, structured manner.  
- **State Management:** Implemented using the `useState` hook inside `App.jsx`.  
- **Virtual DOM:** Efficiently updates UI based on state changes.  
- **Hooks:** Introduced `useState` for local state management.  

---

### Outcome
By the end of this project, learners will understand:
- How React projects are structured  
- How data flows between components  
- How to separate concerns between logic, layout, and style  
- The foundational architecture needed for scalable React apps  

---

### Reflection
Think about:
1. How does React’s **component tree** resemble the **OOP structure** you used in JavaScript?  
2. Why is it important to separate logic into smaller reusable parts?  
3. How might you manage shared data (state) across multiple components in larger applications?

---