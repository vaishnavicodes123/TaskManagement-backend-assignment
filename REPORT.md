# Project Report – Task Management API

## 1. Introduction

This project is part of my Osumare backend assignment. I developed a simple Task Management API using Node.js and Express.js.

The main purpose of this project is to perform basic operations on tasks.

## 2. Tools and Technologies

- Node.js
- Express.js
- JavaScript
- Postman
- Visual Studio Code

## 3. How I Developed the Project

First, I created a Node.js project and installed Express.js.

After that, I created separate folders for routes, controllers and data to keep the code organized.

I used an array to store task details. Then I created different API routes to add, view, update and delete tasks.

I also added basic validation to check the task title and description.

## 4. API Operations

I implemented the following operations:

- GET: To view all tasks or a particular task.
- POST: To add a new task.
- PUT: To update an existing task.
- DELETE: To remove a task.

## 5. Authentication and Authorization:

The project includes user registration and login functionality. Passwords are stored in hashed form using bcryptjs. JWT tokens are generated after successful login.

Authentication middleware protects the POST, PUT and DELETE task endpoints. Each task is linked to the user who created it, so users can update and delete only their own tasks.
## 6. Testing

I tested all the API operations using Postman. I also checked how the API responds when a task is not found or when required details are missing.

## 7. Conclusion

Through this project, I got practical experience working with Node.js, Express.js and REST APIs. I also learned how to create API routes, handle requests and test API responses.