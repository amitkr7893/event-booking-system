# Event Booking System

A full-stack event booking system where users can register, log in, view events, and book seats.
Admins can create, edit, and manage events with proper seat handling.


# My Approach

Started with backend APIs first (auth + events)

Designed clear data models for users and events

Implemented JWT authentication with role checks

Focused on correct seat-count logic to avoid data bugs

Built admin panel before user booking flow

Kept frontend simple, clean, and readable

Used Context API for global auth state

Handled errors and validations on both frontend and backend

## Tech Stack

### Frontend

React

React Router

Context API (authentication)

Axios

CSS (custom styling)

### Backend

Node.js

Express.js

MongoDB

Mongoose

JWT Authentication

## Features
### User

Register and login

View all available events

Book seats for an event

See updated available seats in real time

### Admin

Secure admin login

Create new events

Edit existing events

Update total seats safely without breaking existing bookings

View all events in a dashboard


## How the System Works

User registers and logs in

JWT token is generated and stored on the client

Frontend sends token with every protected request

Backend verifies token using middleware

Events are fetched from MongoDB and shown to users

Admin actions are protected using role-based middleware

Seat logic ensures:

Booked seats are never lost

Increasing total seats increases available seats correctly

Reducing seats below booked count is not allowed



# Local Setup
## 1. Clone the repository
```
git clone https://github.com/amitkr7893/event-booking-system.git
```

## 2. Backend setup
```
cd backend
npm install
```
Create a .env file:
```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
STRIPE_SECRET=your_secret_key // strating with sk...
EMAIL_USER=your_email
EMAIL_PASS=your_paasword
```

## Run backend:
```
node server.js
```

## 3. Frontend setup
```
cd frontend
npm install
npm start
```

Frontend runs on:

http://localhost:3000

Backend runs on:

http://localhost:5000