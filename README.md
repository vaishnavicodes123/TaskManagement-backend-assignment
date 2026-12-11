# Task Management API

This is my backend assignment for Osumare. I created a simple Task Management API using Node.js and Express.js.

The API allows users to create, view, update and delete tasks.

## Features

- Get all tasks
- Get a task by ID
- Add a new task
- Update a task
- Delete a task
- Basic input validation
- Pagination for viewing tasks page by page

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

## Project Structure

```text
Backend-assignment/
├── controllers/
│   └── taskControllers.js
├── data/
│   └── tasks.js
├── routes/
│   └── taskRoutes.js
├── images/
├── server.js
├── package.json
├── API_DOCUMENTATION.md
├── REPORT.md
└── README.md
```

## How to Run

1. Clone this repository.
2. Open the project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. The server will start at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint    | Purpose       |
|---     |---          |---            |
| GET    | `/tasks`    | Get all tasks |
| GET    | `/tasks/:id`| Get one task  |
| POST   | `/tasks`    | Add a task    |
| PUT    | `/tasks/:id`| Update a task |
| DELETE | `/tasks/:id | Delete a task |

## Testing

I tested all the API operations using Postman. Screenshots of the testing are available in the `images` folder.

## Note

Task data is stored in an array, so it gets cleared when the server restarts.