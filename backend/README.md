# CodeRank Backend

## Project Overview

CodeRank is a secure and scalable online code execution platform, designed to allow users to write, run, and manage code snippets in various programming languages from a web interface. The backend supports multiple languages via Docker-based sandboxing, enforces authentication, and provides endpoints for code submissions, execution history, and individual code retrieval.

***

## Features

- Multi-language code execution (Python, JavaScript, Java) in isolated Docker containers
- User authentication with JWT
- RESTful API for code submission and result retrieval
- Rate-limiting, input validation, and detailed error handling
- Code execution history and the ability to revisit and rerun previous code

***

## Technology Stack

- **Node.js** + **Express** — REST API server
- **MongoDB** + **Mongoose** — Data storage for users and execution records
- **Docker** — Containerized, secure code execution environments
- **JWT** — Auth and route protection
- **Winston** — Logging
- **express-rate-limit** — Request throttling for security

***

## Folder Structure

```
coderank/
├── src/
│   ├── api/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── validators/
│   ├── core/
│   │   └── execution/
│   ├── models/
│   ├── config/
│   └── utils/
├── docker/           # Dockerfiles for each language
├── scripts/          # Utility scripts (optional)
├── tests/            # Unit and integration tests
├── .env.example
├── .gitignore
├── package.json
├── docker-compose.yml
├── server.js
└── README.md
```

***

## Local Setup

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (local or remote instance)
- [Docker](https://www.docker.com/) (for code execution sandboxing)

***

### 2. Clone the Repository

```bash
git clone https://github.com/codingraft/coderank.git
cd coderank
```

***

### 3. Setup Environment

- Copy the environment template and edit as needed:
  ```bash
  cp .env.example .env
  ```
- Set your MongoDB URI and JWT secret in `.env` file.

***

### 4. Install Dependencies

```bash
npm install
```

***

### 5. Build Docker Language Images

Build the sandbox images for each language:

```bash
docker build -t coderank-python ./docker/python
docker build -t coderank-java ./docker/java
docker build -t coderank-javascript ./docker/javascript
docker build -t coderank-cpp ./docker/cpp
```

***

### 6. Start MongoDB

- Start a local MongoDB instance, or
- Use Docker:  
  ```bash
  docker run -d -p 27017:27017 --name coderank-mongo mongo
  ```

***

### 7. Run the Backend Server

```bash
npm start
```
Or, for development:
```bash
npm run dev
```

***

### 8. API Usage

- **Register:** `POST /api/auth/register`
- **Login:** `POST /api/auth/login`
- **Get profile:** `GET /api/auth/me`
- **Submit/Run code:** `POST /api/execute`
- **Get execution history:** `GET /api/execute/history`
- **Get execution by ID:** `GET /api/execute/:id`

Use tools like Postman to interact with the API.

***

## Notes

- **Docker must be running** for code execution to work.
- For production, secure secrets, enable HTTPS, and use managed databases and volumes.

***

