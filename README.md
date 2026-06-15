# Task Management Application

## Overview

The Task Management Application is a web-based application developed using Java, Spring Boot, MySQL, HTML, CSS, and JavaScript. It helps users create, manage, update, and delete tasks efficiently.

## Features

* Add new tasks
* View all tasks
* Update existing tasks
* Delete tasks
* Mark tasks as completed or pending
* Store task information in MySQL database
* User-friendly interface

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Java
* Spring Boot
* Spring Data JPA

### Database

* MySQL

### Tools

* Eclipse IDE / IntelliJ IDEA
* Maven
* Postman
* Git & GitHub

## Project Architecture

User Interface (HTML/CSS/JS)
↓
REST API
↓
Spring Boot Controller
↓
Service Layer
↓
Repository Layer
↓
MySQL Database

## Database Schema

### Task Table

| Column Name | Data Type    |
| ----------- | ------------ |
| id          | BIGINT       |
| title       | VARCHAR(100) |
| description | TEXT         |
| status      | VARCHAR(20)  |

## API Endpoints

### Get All Tasks

GET /tasks

### Create Task

POST /tasks

### Update Task

PUT /tasks/{id}

### Delete Task

DELETE /tasks/{id}

## Installation Steps

### 1. Clone Repository

git clone https://github.com/yourusername/task-management.git

### 2. Create Database

CREATE DATABASE taskdb;

### 3. Configure Database

Update application.properties:

spring.datasource.url=jdbc:mysql://localhost:3306/taskdb
spring.datasource.username=root
spring.datasource.password=your_password

### 4. Build Project

mvn clean install

### 5. Run Application

mvn spring-boot:run

### 6. Access Application

http://localhost:8080

## Future Enhancements

* User Authentication
* JWT Security
* Task Priority Management
* Due Date Tracking
* Email Notifications
* Dashboard Analytics

## Learning Outcomes

* CRUD Operations
* REST API Development
* Spring Boot Framework
* Database Connectivity
* MVC Architecture
* Full Stack Development

## Author

Harshitha Goud

## License

This project is created for educational and learning purposes.
