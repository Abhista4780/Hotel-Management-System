# 🏨 Hotel Management System

A full-stack hotel management web application built with **Spring Boot** (backend) and **React + Vite** (frontend). It supports two roles — **Admin** and **Guest** — with JWT-based authentication, real-time room availability, booking management, and a consistent modern UI across both portals.

---

## 📸 Features

### 🔐 Authentication
- JWT-based login and registration
- Role-based access control (Admin / Guest)
- Tokens stored in `localStorage`, sent with every API request
- Admin account auto-seeded on first startup

### 👤 Guest Portal
- Overview dashboard with stats and recent bookings
- Browse all rooms with availability status
- Book available rooms with date selection
- View and track personal bookings
- User profile page

### 🔑 Admin Portal
- Admin dashboard with revenue, occupancy, and system stats
- Full room management — create, edit, delete, update status
- Full guest management — register, edit, delete guests
- Full booking management — create reservations, update status, delete bookings
- All admin routes protected — inaccessible to guest accounts

---

## 🛠 Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS            |
| Backend   | Spring Boot 3.2.5, Java 21              |
| Database  | MySQL                                   |
| ORM       | Spring Data JPA / Hibernate             |
| Auth      | Spring Security + JWT (jjwt 0.11.5)    |
| Password  | BCrypt                                  |

---

## 📁 Project Structure

```
Hotel Management System/
├── backend/                        # Spring Boot API
│   └── src/main/java/com/example/backend/
│       ├── config/
│       │   ├── SecurityConfig.java     # JWT filter chain, route protection
│       │   ├── JwtUtil.java            # Token generation & validation
│       │   ├── JwtFilter.java          # Per-request token verification
│       │   └── DataLoader.java         # Seeds admin user + sample data
│       ├── controller/
│       │   ├── AuthController.java     # POST /api/auth/login & /register
│       │   ├── RoomController.java
│       │   ├── GuestController.java
│       │   └── BookingController.java
│       ├── entity/
│       │   ├── AppUser.java
│       │   ├── Room.java
│       │   ├── Guest.java
│       │   └── Booking.java
│       ├── repository/
│       ├── service/
│       └── dto/
│
└── frontend/                       # React + Vite SPA
    └── src/
        ├── pages/
        │   ├── AdminDashboard.jsx
        │   ├── UserPortal.jsx
        │   ├── RoomManagement.jsx
        │   ├── GuestManagement.jsx
        │   ├── BookingManagement.jsx
        │   ├── MyBookings.jsx
        │   └── UserProfile.jsx
        ├── components/
        │   ├── BookingModal.jsx
        │   ├── BookingContext.jsx
        │   ├── ProtectedRoute.jsx
        │   └── SuccessNotification.jsx
        ├── services/
        │   └── api.js                  # All API calls with JWT header
        ├── constants.js                # SESSION_KEY, VALID_ROLES
        └── App.jsx                     # Auth flow + shared layout
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Java 21+
- Node.js 18+
- MySQL running locally

---

### 1. Database Setup

Create the database (auto-created on first run via `createDatabaseIfNotExist=true`):

```sql
CREATE DATABASE IF NOT EXISTS Hotel_db;
```

---

### 2. Backend Setup

```bash
cd backend
```

Update `src/main/resources/application.properties` with your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/Hotel_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_password
```

Run the backend:

```bash
./mvnw spring-boot:run
# or on Windows
mvnw.cmd spring-boot:run
```

The server starts on **http://localhost:8080**

On first startup it will:
- Create all tables automatically
- Seed the admin account: `admin@hotel.com / admin123`
- Seed 20 sample rooms, 10 guests, and 12 bookings

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app runs on **http://localhost:5173**

---

## 🔑 Default Credentials

| Role  | Email              | Password  |
|-------|--------------------|-----------|
| Admin | admin@hotel.com    | admin123  |
| Guest | Register via Sign Up |         |

---

## 🌐 API Endpoints

### Auth (Public)
| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| POST   | `/api/auth/register`  | Register new user  |
| POST   | `/api/auth/login`     | Login, returns JWT |

### Rooms (Authenticated)
| Method | Endpoint                        | Description          |
|--------|---------------------------------|----------------------|
| GET    | `/api/rooms`                    | Get all rooms        |
| GET    | `/api/rooms/available`          | Get available rooms  |
| POST   | `/api/rooms`                    | Create room (Admin)  |
| PUT    | `/api/rooms/{id}`               | Update room (Admin)  |
| PATCH  | `/api/rooms/{id}/status`        | Update status (Admin)|
| DELETE | `/api/rooms/{id}`               | Delete room (Admin)  |

### Guests (Admin only)
| Method | Endpoint              | Description       |
|--------|-----------------------|-------------------|
| GET    | `/api/guests`         | Get all guests    |
| POST   | `/api/guests`         | Create guest      |
| PUT    | `/api/guests/{id}`    | Update guest      |
| DELETE | `/api/guests/{id}`    | Delete guest      |

### Bookings (Authenticated)
| Method | Endpoint                          | Description           |
|--------|-----------------------------------|-----------------------|
| GET    | `/api/bookings`                   | Get all bookings      |
| GET    | `/api/bookings/guest/{guestId}`   | Get bookings by guest |
| POST   | `/api/bookings`                   | Create booking        |
| PATCH  | `/api/bookings/{id}/status`       | Update status         |
| DELETE | `/api/bookings/{id}`              | Delete booking        |

> All protected endpoints require `Authorization: Bearer <token>` header.

---

## 🔒 Security

- Passwords hashed with **BCrypt**
- JWT tokens signed with **HS256**, expire after **24 hours**
- `/api/auth/**` is the only public route
- `/api/guests/**` restricted to `ROLE_ADMIN`
- Frontend `ProtectedRoute` component blocks admin pages from guest sessions
- Session + token both required on page load — tampered localStorage is rejected

---

## 🚀 Room Status Types

| Status        | Description                  |
|---------------|------------------------------|
| `AVAILABLE`   | Ready to book                |
| `OCCUPIED`    | Currently checked in         |
| `MAINTENANCE` | Under maintenance            |
| `RESERVED`    | Reserved but not checked in  |

## 📋 Booking Status Types

| Status        | Description              |
|---------------|--------------------------|
| `CONFIRMED`   | Booking confirmed        |
| `CHECKED_IN`  | Guest has checked in     |
| `CHECKED_OUT` | Guest has checked out    |
| `CANCELLED`   | Booking was cancelled    |

---

## 👨‍💻 Development Notes

- Frontend uses **inline styles** (not Tailwind) for all page/card components for consistency
- Tailwind is used only for the auth page and shared layout utilities
- All API calls automatically attach the JWT token via `api.js`
- Admin is seeded via `DataLoader.java` — no manual DB insert needed
