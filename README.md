# Employee Management System API

A RESTful backend API for managing employee records with JWT-based authentication, built with Node.js, Express, and MongoDB.

## 📋 Features

- **User Authentication**: Register and login with JWT tokens
- **Employee CRUD Operations**: Create, Read, Update, Delete employee records
- **Secure Password Storage**: Passwords hashed using bcrypt
- **Protected Routes**: JWT middleware ensures only authenticated users can access employee data
- **Automatic Salary Calculation**: Total salary computed automatically using Mongoose middleware
- **Data Validation**: Input validation using Mongoose schemas
- **Role-Based Access**: Support for admin and HR roles

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Security**: bcrypt for password hashing
- **Environment Management**: dotenv

## 📦 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Either:
  - Local MongoDB installation - [Download](https://www.mongodb.com/try/download/community)
  - MongoDB Atlas account (free cloud database) - [Sign up](https://www.mongodb.com/cloud/atlas)
- **npm** (comes with Node.js)

## 🚀 Installation

1. **Clone or download the project**
   ```bash
   cd node-assignment
