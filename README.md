# Microservice Node.js Project

This project demonstrates a simple microservices architecture using Node.js, Docker Compose, MongoDB, and RabbitMQ. It consists of three main services:

- **user-service**: Handles user-related operations and connects to MongoDB.
- **task-service**: Manages tasks and communicates with other services via RabbitMQ.
- **notification-service**: Listens for task events from RabbitMQ and logs notifications.

## Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop)
- [Node.js](https://nodejs.org/) (for local development)
- [MongoDB](https://www.mongodb.com/)
- [RabbitMQ](https://www.rabbitmq.com/download.html) (for local development or use Docker)

## Project Structure

```
.
├── docker-compose.yml
├── user-service/
│   ├── dockerfile
│   ├── index.js
│   └── package.json
├── task-service/
│   ├── dockerfile
│   ├── index.js
│   └── package.json
├── notification-service/
│   ├── dockerfile
│   ├── index.js
│   └── package.json
```

## How to Run

1. **Clone the repository:**

   ```sh
   git clone <repo-url>
   cd microservice_nodejs
   ```

2. **Start all services with Docker Compose:**

   ```sh
   docker compose up --build
   ```

   This will build and start MongoDB, RabbitMQ, and all three Node.js services.

3. **Access the services:**
   - User Service: http://localhost:3001
   - Task Service: http://localhost:3002
   - Notification Service: http://localhost:3003
   - RabbitMQ Connection URL post: http://localhost:5672
   - RabbitMQ Management UI: http://localhost:15672 (default user/pass: guest/guest)

##
