# Task Management API

## 1. About the Project

I created this project using Node.js and Express.js. It is a simple Task Management API that allows users to add, view, update and delete tasks.

For this project, I have stored the task details in an array instead of using a database.

## 2. Base URL

`http://localhost:3000`

## 3. API Details

### 1. Get All Tasks

- **Method:** GET
- **URL:** `/tasks`
- **Purpose:** To get the list of tasks.

This API also supports pagination. We can use page and limit to decide how many tasks should be displayed.

## Available options:

- page – Select the page number.
- limit – Set the number of tasks per page.
- completed – Filter completed or pending tasks.
- search – Search tasks using their title.
- sortBy – Sort tasks by ID or title.
- order – Arrange tasks in ascending or descending order.

**Example:**

`/tasks?page=1&limit=2`

- `page`: Selects which page to display.
- `limit`: Sets the number of tasks on each page.

**Sorting and Filtering Examples:**

- `/tasks?completed=true` – Displays completed tasks.
- `/tasks?completed=false` – Displays pending tasks.
- `/tasks?search=assignment` – Searches tasks by title.
- `/tasks?sortBy=title&order=asc` – Sorts tasks by title in ascending order.
- `/tasks?sortBy=id&order=desc` – Sorts tasks by ID in descending order.

**Response includes:**
- Current page
- Total number of tasks after filtering
- Total number of pages
- Tasks available on that page

**Status Codes:**
- 200 OK – Tasks fetched successfully.
- 400 Bad Request – Invalid page, limit, sorting or filtering value.

### 2. Get Task by ID

- **Method:** GET
- **URL:** `/tasks/:id`
- **Purpose:** To get details of a particular task using its ID.
- **Status Code:** 200 OK
- **If task is not found:** 404 Not Found

### 3. Add a New Task

- **Method:** POST
- **URL:** `/tasks`
- **Purpose:** To add a new task.

**Request Body:**

```json
{
  "title": "Complete assignment",
  "description": "Finish the backend project"
}
```

- **Status Code:** 201 Created
- **If details are missing:** 400 Bad Request

### 4. Update a Task

- **Method:** PUT
- **URL:** `/tasks/:id`
- **Purpose:** To update an existing task.

**Request Body:**

```json
{
  "title": "Updated assignment",
  "description": "Complete API testing",
  "completed": true
}
```

- **Status Code:** 200 OK
- **If task is not found:** 404 Not Found
- **If details are invalid:** 400 Bad Request

### 5. Delete a Task

- **Method:** DELETE
- **URL:** `/tasks/:id`
- **Purpose:** To delete a task using its ID.
- **Status Code:** 200 OK
- **If task is not found:** 404 Not Found


## 4. Authentication

### 1. Register User

**Method:** POST

**URL:** `http://localhost:3000/auth/register`

**Request Body:**

```json
{
    "name": "abc",
    "email": "abc@example.com",
    "password": "test123"
}
```

**Success Response:** 201 Created

A new user is registered successfully. The password is stored in hashed form.

### 2. Login User

**Method:** POST

**URL:** `http://localhost:3000/auth/login`

**Request Body:**

```json
{
    "email": "abc@example.com",
    "password": "test123"
}
```

**Success Response:** 200 OK

Returns a JWT token after successful login.

The token is used to access protected task endpoints.

## 3. Authorization

The following endpoints require a valid JWT token:

- POST `/tasks` – Create a new task.
- PUT `/tasks/:id` – Update an existing task.
- DELETE `/tasks/:id` – Delete a task.

**How to send the token:**

In Postman, open the Authorization tab, select Bearer Token and paste the login token.

**Access Rules:**

- GET endpoints are publicly accessible.
- Only logged-in users can create tasks.
- Users can update and delete only their own tasks.

**Status Codes:**

- 201 Created – User registered successfully.
- 200 OK – Login successful.
- 401 Unauthorized – Missing or invalid token, or incorrect login details.
- 404 Not Found – Task not found or task does not belong to the logged-in user.
- 400 Bad Request – Invalid registration or login details.

## 5. Input Validation

I have added a few checks while creating and updating tasks:

- Title should not be empty.
- Description should not be empty.
- The task ID should exist when updating or deleting a task.

## 6. Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman for testing

## 7. How to Run the Project

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. The server will start at `http://localhost:3000`.
6. Use Postman to test the API.

## 8. Note

I have used an in-memory array to store tasks. This means the task data will be cleared whenever the server restarts.

## 9. API Testing Screenshots

The following screenshots show the API testing done using Postman.

### GET All Tasks
![GET All Tasks](Backend-assignment/images/GET_Tasks.png)

### GET All Tasks
![GET Invalid pagination response](Backend-assignment/images/GET_Invalid_Task.png)

### GET Task by ID
![GET Task by ID](Backend-assignment/images/GET_task_by_ID.png)

### Create Task
![Create Task](Backend-assignment/images/POST_create_task.png)

### Update Task
![Update Task](sBackend-assignment/images/PUT_update_task.png)

### Delete Task
![Delete Task](Backend-assignment/images/DELET_task.png)

### Authentication 
![Register Task](Backend-assignment/images/POST_Auth_Registration.png)
![Login Task](Backend-assignment/images/POST_Auth_Login.png)