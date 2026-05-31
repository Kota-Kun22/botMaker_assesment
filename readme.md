# Full Stack Role-Based Authentication System

## Overview

This project is a Full Stack Authentication and Authorization System built using Spring Boot and React.

The application provides:

* User Registration
* User Login
* JWT Authentication
* Role-Based Authorization (USER / ADMIN)
* Protected Routes
* User Dashboard
* Admin Dashboard

---

## Tech Stack

### Backend

* Java 21
* Spring Boot
* Spring Security
* Spring Data JPA
* JWT Authentication
* MySQL
* Swagger OpenAPI
* Maven

### Frontend

* React
* TypeScript
* React Router DOM
* Axios
* React Hook Form
* React Query
* Vite

---

## Project Structure

```text
botMaker_assesment
│
├── backend
│
├── frontend
│
├── screenshots
│
└── README.md
```

---

## Backend Setup

### Database

Create a MySQL database:

```sql
CREATE DATABASE assesment_mybot;
```

### Configure application.properties

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/assesment_mybot
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD

spring.app.jwtSecret=YOUR_SECRET_KEY
spring.app.jwtExpirationMs=3000000
```

### Run Backend

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

Swagger URL:

```text
http://localhost:8080/swagger-ui/index.html
```

---

## Frontend Setup

Navigate to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run application:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## API Endpoints

### Authentication

| Method | Endpoint           |
| ------ | ------------------ |
| POST   | /api/auth/register |
| POST   | /api/auth/login    |

### User

| Method | Endpoint  |
| ------ | --------- |
| GET    | /api/user |

### Admin

| Method | Endpoint   |
| ------ | ---------- |
| GET    | /api/admin |

---

## Features

* JWT Based Authentication
* Role Based Authorization
* Protected Frontend Routes
* Secure API Access
* React Query Data Fetching
* React Hook Form Validation
* MySQL Persistence
* Swagger Documentation

---

## Test Credentials

### Admin

```text
Email: admin@gmail.com
Password: Password123
```

### User

```text
Email: test@gmail.com
Password: Password123
```

---

## Screenshots

Screenshots are available inside the screenshots folder.

---

## Author

Harsh Rastogi
