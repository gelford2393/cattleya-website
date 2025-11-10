# Cattleya Server Backend

Node.js Express server with MySQL database for the Cattleya website.

## Setup Instructions

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the server directory:
```bash
cp .env.example .env
```

Edit the `.env` file with your MySQL credentials:
```
PORT=5000
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=cattleya_db
```

### 3. Create Database
Run the following SQL commands to create your database and tables:

```sql
CREATE DATABASE cattleya_db;

USE cattleya_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 4. Run the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## Project Structure

```
server/
├── config/
│   └── database.js       # MySQL connection pool
├── controllers/
│   └── userController.js # User CRUD operations
├── middleware/
│   └── validation.js     # Request validation
├── models/
│   └── User.js          # User model
├── routes/
│   └── userRoutes.js    # User API routes
├── .env.example         # Environment variables template
├── .gitignore
├── package.json
├── server.js            # Main entry point
└── README.md
```

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Testing the API

You can test the API using curl or any API client like Postman:

```bash
# Get all users
curl http://localhost:5000/api/users

# Create a user
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```
