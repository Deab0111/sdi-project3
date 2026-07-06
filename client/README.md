# Military IT Help Desk Ticket System

## Overview

The Military IT Help Desk Ticket System is a full-stack web application designed to help military personnel submit, track, and manage technical support requests. Users can create tickets for hardware, software, and network issues, while technicians can view assigned tickets and update their status.

This project demonstrates full-stack web development using React, Express, and PostgreSQL while implementing RESTful API principles and test-driven development.

---

## Features

* Create new IT support tickets
* View all submitted tickets
* View detailed information for each ticket
* Edit existing tickets
* Delete tickets
* Filter tickets using query parameters
* View tickets by user or military unit
* Assign technicians to tickets
* View notes associated with tickets
* Cookie-based user persistence
* RESTful API with full CRUD functionality
* Automated backend testing using Jest and SuperTest

---

## Technologies Used

### Frontend

* React
* React Router
* Styled Components

### Backend

* Node.js
* Express.js
* Knex.js

### Database

* PostgreSQL
* Docker

### Testing

* Jest
* SuperTest

---

## Database Structure

The application uses the following relational tables:

* Units
* Users
* Tickets
* Technicians
* Ticket Assignments
* Ticket Notes

Relationships include:

* One Unit → Many Users
* One User → Many Tickets
* One Ticket → Many Notes
* Many Tickets ↔ Many Technicians (through Ticket Assignments)

---

## API Endpoints

### Tickets

* GET `/api/tickets`
* GET `/api/tickets/:id`
* POST `/api/tickets`
* PUT `/api/tickets/:id`
* DELETE `/api/tickets/:id`

### Users

* GET `/api/users`
* GET `/api/users/:id`
* GET `/api/users/:id/tickets`

### Units

* GET `/api/units`
* GET `/api/units/:id`
* GET `/api/units/:id/tickets`

### Technicians

* GET `/api/technicians`
* GET `/api/technicians/:id`
* GET `/api/technicians/:id/tickets`

### Notes

* GET `/api/notes`
* POST `/api/notes`

---

## Installation

### Clone the repository

```bash
git clone <repository-url>
```

### Backend

```bash
cd server
npm install
```

### Frontend

```bash
cd client
npm install
```

---

## Database Setup

Run the database migrations:

```bash
npx knex migrate:latest
```

Seed the database with sample data:

```bash
npx knex seed:run
```

---

## Running the Application

Start the backend server:

```bash
cd server
npm run dev
```

Start the frontend:

```bash
cd client
npm run dev
```

Open your browser to:

```text
http://localhost:5173
```

---

## Running Tests

Run all backend tests:

```bash
npm test
```

---

## Future Improvements

* User authentication and authorization
* Technician dashboard
* Ticket search and advanced filtering
* Email notifications
* File uploads for screenshots
* Ticket history and audit logs
* Mobile-responsive improvements
* Deployment to a cloud hosting platform

---

## Author

Alex Deab

---

## License

This project was created for educational purposes as part of an Air Force software development course.
