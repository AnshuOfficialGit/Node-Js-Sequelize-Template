🚀 Node.js Node-Js-Sequelize-Template

This project is a secure and scalable Node.js REST API built with Express 5, Sequelize (MySQL), Redis, and JWT authentication.
It supports user registration, login, listing users, creating users, and viewing user details.
Security is enhanced with CSRF protection, Helmet, Rate limiting, Joi validation, and clustering for scalability.

📦 Dependencies

Main libraries used in this project:

express – Web framework

sequelize – ORM for MySQL

mysql2 – MySQL driver

jsonwebtoken – JWT-based authentication

bcryptjs – Password hashing

redis – Caching layer for faster performance

csurf – CSRF protection

cookie-parser – Parse cookies

cors – Cross-origin resource sharing

helmet – Secures HTTP headers

express-rate-limit – Rate limiting for brute-force protection

joi – Schema validation

moment – Date/time utilities

⚙️ Installation

Clone the repository

git clone https://github.com/AnshuOfficialGit/Node-Js-Sequelize-Template
cd user-management-api

Install dependencies

npm install

Setup environment variables
Create a .env file in the root directory:

PORT=5000
DB_HOST=127.0.0.1
DB_USER=root
DB_PASS=yourpassword
DB_NAME=user_management
JWT_SECRET=your_jwt_secret
REDIS_HOST=127.0.0.1
REDIS_PORT=6379

Setup MySQL database

CREATE DATABASE user_management;

Run migrations (if you’re using Sequelize CLI)

npx sequelize-cli db:migrate

Run Redis server

redis-server

🚦 Running the Application
Single process
npm start

Cluster mode (multi-core support)
node cluster.js

🔑 API Endpoints
Authentication

POST /auth/register → Register new user

POST /auth/login → Login and get JWT

Users

GET /users/ → List all users (cached in Redis)

POST /user/save → Create a new user

GET /user/:id → Get user details

⚠️ All user routes are protected with verifyToken middleware (JWT authentication).

🔒 Security Features

JWT Authentication → Protects API routes.

Password Hashing → Using bcryptjs.

CSRF Protection → Using csurf + cookies.

Helmet → Sets secure HTTP headers.

Rate Limiting → Protects against brute-force attacks.

Validation → Using joi for request body validation.

⚡ Caching with Redis

User list (/users/) is cached in Redis for faster response.

Whenever a new user is created (/user/save), the cache is invalidated (redisClient.del("users:list")).


🖥️ Tech Highlights

Scalable: Runs in cluster mode to utilize all CPU cores.

Secure: Implements industry best practices for API security.

Performant: Uses Redis for caching frequently accessed data.

Clean Architecture: Organized into routes, controllers, middlewares, and helpers.
