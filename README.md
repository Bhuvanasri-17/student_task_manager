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



\## Project Structure



```text

student\_task\_manager/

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

├── .gitignore

└── README.md

```



\## How to Run the Project



\### 1. Clone the repository



```bash

https://github.com/Bhuvanasri-17/student_task_manager.git

```



\### 2. Start the backend



```bash

cd backend

npm install





Create a .env file inside the backend folder. Copy the contents of .env.example into it and replace your\_mongodb\_connection\_string with your own MongoDB connection string.

```



npm run dev



Configure your MongoDB connection string in the backend `.env` file.



\### 3. Start the frontend



Open another terminal:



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



\## AI-Assisted Development



AI assistance was used during development for guidance on:



\- MERN project setup and folder structure.

\- MongoDB Atlas connection.

\- Backend API development.

\- React frontend development.

\- Debugging and testing.



All generated code was reviewed and tested during development.



\## Author



M Bhuvana Sri





