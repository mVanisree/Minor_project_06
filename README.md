# Blog REST API with CRUD Operations

## Project Overview

This project is a RESTful Blog API developed using Node.js and Express.js. It allows users to manage blog posts by performing CRUD operations: Create, Read, Update, and Delete.

The project uses JSON file storage to store blog post data and follows a modular folder structure using routes, controllers, middleware, and data files.

## Features Implemented

* Create a new blog post
* Retrieve all blog posts
* Retrieve a single blog post using its ID
* Update an existing blog post
* Delete a blog post
* Input validation using middleware
* Meaningful error messages
* Proper HTTP status codes
* JSON request and response handling
* JSON file storage

## Technologies Used

* Node.js
* Express.js
* Nodemon
* JavaScript
* JSON

## Project Structure

```text
week-06-blog-api/
│
├── controllers/
│   └── postController.js
│
├── data/
│   └── posts.json
│
├── middleware/
│   └── validatePost.js
│
├── routes/
│   └── postRoutes.js
│
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## API Endpoints

### 1. Create a Blog Post

**Method:** POST

**Endpoint:**

`/posts`

The request should contain:

* Title
* Content
* Author
* Category

### 2. Get All Blog Posts

**Method:** GET

**Endpoint:**

`/posts`

Returns all available blog posts in JSON format.

### 3. Get a Single Blog Post

**Method:** GET

**Endpoint:**

`/posts/:id`

Returns a specific blog post using its ID.

### 4. Update a Blog Post

**Method:** PUT

**Endpoint:**

`/posts/:id`

Allows the title, content, author, and category of an existing blog post to be updated.

### 5. Delete a Blog Post

**Method:** DELETE

**Endpoint:**

`/posts/:id`

Deletes a blog post using its ID.

## Installation Steps

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Open the project folder

```bash
cd week-06-blog-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The server will run at:

`http://localhost:5000`

## Testing Instructions

The API endpoints can be tested using tools such as Postman, Thunder Client, or Insomnia.

The home route can be tested by opening:

`http://localhost:5000/`

Expected response:

```json
{
  "message": "Welcome to Blog REST API"
}
```

## HTTP Status Codes Used

* **200 OK** – Request completed successfully
* **201 Created** – Blog post created successfully
* **400 Bad Request** – Invalid or missing input data
* **404 Not Found** – Blog post or route not found
* **500 Internal Server Error** – Server error

## Author

Vani Sree
