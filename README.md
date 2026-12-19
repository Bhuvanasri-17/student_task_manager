\# Student Task Manager



A MERN stack application that helps students organize and manage their academic tasks.



\## Features



\- Add new tasks.

\- View all saved tasks.

\- Edit existing tasks.

\- Delete tasks.

\- Set task descriptions and due dates.

\- Track task status: Pending, In Progress, and Completed.

\- Form validation to prevent empty task titles.

\- Responsive design for desktop and mobile devices.



\## Technologies Used



\*\*Frontend\*\*

\- React.js

\- HTML

\- CSS

\- JavaScript

\- Vite



\*\*Backend\*\*

\- Node.js

\- Express.js



\*\*Database\*\*

\- MongoDB Atlas

\- Mongoose



## Project Structure

```text
student_task_manager/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── screenshots/
├── .gitignore
└── README.md
```



## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/Bhuvanasri-17/student_task_manager.git
cd student_task_manager
```

### 2. Start the backend

Open a terminal in the project folder and run:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder. Copy the contents of `.env.example` into it and add your MongoDB Atlas connection string.

Then run:

```bash
npm run dev
```

### 3. Start the frontend

Open another terminal in the project folder and run:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.





\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/tasks | Add a task |

| GET | /api/tasks | Get all tasks |

| PUT | /api/tasks/:id | Update a task |

| DELETE | /api/tasks/:id | Delete a task |



\## Testing



The following operations were tested:



\- Creating tasks

\- Viewing tasks

\- Updating tasks

\- Deleting tasks

\- Empty-title validation

\- Task status selection

\- Responsive mobile layout

## Known Limitations

- The application currently supports basic task management without user authentication.
- The backend API URL is configured directly in the frontend.
- Tasks are stored in a shared database and are not separated by individual users.



\## Author



M Bhuvana Sri


## Screenshots

### Desktop View
![Student Task Manager Desktop](screenshots/student-task-manager.png)

### Mobile View
![Student Task Manager Mobile](screenshots/student-task-manager-mobile.png)


## AI-Assisted Development (CodeZero)

CodeZero AI IDE was used to support project understanding and code review.

### Activity 1: Project Architecture Explanation
**Prompt:** Explain my Student Task Manager project architecture. Do not modify any files.

**Outcome:** CodeZero explained the MERN architecture, including the React frontend, Express backend, MongoDB database, Mongoose model, CRUD API routes, and data flow between the components.

### Activity 2: Backend Code Review
**Prompt:** Review my backend code, especially server.js, Task.js and taskRoutes.js. Identify any possible bugs, missing validation, or error-handling improvements. Explain your suggestions in simple terms. Do not modify any files.

**Outcome:** CodeZero reviewed the backend and identified improvement areas such as startup configuration, input validation, safe request-field handling, CORS configuration, invalid task ID handling, and error responses.

**Verification:** The suggested changes were reviewed against the existing code. No backend files were modified during this review.

### Activity 3: Frontend Code Review

**Prompt:** Review my React frontend code, especially App.jsx and App.css. Explain how task creation, editing, deletion, API integration, form validation, and responsive design work. Identify possible bugs or improvements in simple terms. Do not modify any files.

**Outcome:** CodeZero reviewed the React frontend and explained task creation, editing, deletion, API integration, form validation, and responsive CSS design.

**Suggested improvements:** It identified areas such as configurable API URLs, better error messages, loading indicators, and safer due-date handling.

**Verification:** The review was examined without modifying the frontend files.



