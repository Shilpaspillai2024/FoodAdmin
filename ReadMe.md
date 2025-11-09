# Food Delivery Admin Panel

## Project Overview
This is a **Food Delivery Admin Panel** built with **React.js, Node.js (Express), MongoDB (Mongoose), and TypeScript**.  
The application allows an admin to manage **users, categories, products, and orders**, and view a **dashboard summary** with key statistics using MongoDB aggregation.

---

## Tech Stack
- **Frontend:** React.js, TypeScript  
- **Backend:** Node.js, Express.js, TypeScript  
- **Database:** MongoDB (Mongoose)  

---

## Features

### Dashboard
- Displays **total users, total products, total orders, and total revenue**.
- Uses **MongoDB Aggregation Pipeline** for summary statistics.

### Users Management
- **CRUD operations**: Create, Read, Update, Delete users.
- Fields: `name`, `email`, `mobile`.

### Categories Management
- **CRUD operations**: Create, Read, Update, Delete categories.
- Fields: `name`, `description`.

### Products Management
- **CRUD operations**: Create, Read, Update, Delete products.
- Fields: `name`, `categoryId`, `price`, `status`.
- Category selection via dropdown.

### Orders Management
- **Create orders**: Select user, products, quantity, and calculate total.
- Fields: `userId`, `items (productId, quantity, price)`, `totalAmount`, `orderDate`.

---



## Installation

### Backend
```bash
cd backend
npm install
npm run dev  
---
### Frontend


cd frontend
npm install
npm run dev
