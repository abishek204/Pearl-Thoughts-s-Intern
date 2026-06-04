# Schedula API

A healthcare appointment management system built with **NestJS**, **TypeScript**, and **PostgreSQL**.

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| NestJS | Backend Framework |
| TypeScript | Language |
| PostgreSQL | Database |
| TypeORM | ORM / Database Interaction |
| class-validator | Request Validation |
| JWT | Authentication (upcoming) |

---

## 📁 Project Structure

```
src/
├── users/              # User accounts & auth (Patient/Doctor/Admin roles)
├── patients/           # Patient profiles
├── doctors/            # Doctor profiles & management
├── slots/              # Doctor availability time slots
├── appointments/       # Appointment booking, cancel, reschedule
├── notifications/      # System notifications
├── app.module.ts       # Root module
└── main.ts             # Entry point
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js >= 18
- PostgreSQL running locally
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/schedula-abishek.git
cd schedula-abishek
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=schedula_db
JWT_SECRET=your_secret_key
PORT=3000
```

### 4. Create the database
```sql
CREATE DATABASE schedula_db;
```

### 5. Run the application
```bash
# Development mode (with hot reload)
npm run start:dev

# Production mode
npm run start:prod
```

The API will be available at: **http://localhost:3000**

---

## 📡 API Endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/` | Health check |
| GET | `/users` | List all users |
| GET | `/doctors` | List all doctors |
| GET | `/doctors?specialization=cardiology` | Filter doctors |
| GET | `/patients` | List all patients |
| GET | `/slots` | List all slots |
| GET | `/slots/doctor/:doctorId` | Get available slots for a doctor |
| GET | `/appointments` | List all appointments |
| GET | `/appointments/patient/:patientId` | Get appointments for a patient |
| GET | `/notifications/user/:userId` | Get user notifications |
| GET | `/notifications/user/:userId/unread` | Get unread notifications |

---

## 🗄️ Entity Relationship Diagram

See [`er-diagram.md`](./er-diagram.md) for the full ER diagram.

### Core Entities

- **User** — Authentication entity (Patient/Doctor/Admin roles)
- **Patient** — Patient profile linked to User (1:1)
- **Doctor** — Doctor profile linked to User (1:1)
- **Slot** — Doctor's available time slots (Doctor → Slot: 1:N)
- **Appointment** — Booked appointment (Patient → Appointment: 1:N, Slot → Appointment: 1:1)
- **Notification** — System notifications (User → Notification: 1:N)

---

## 🧪 Testing with Hoppscotch / Postman

1. Open Hoppscotch (https://hoppscotch.io) or Postman
2. Make a GET request to `http://localhost:3000`
3. Expected response:
```json
{
  "message": "Schedula API is running 🚀",
  "version": "1.0.0",
  "timestamp": "2026-06-04T...",
  "documentation": "API documentation coming soon"
}
```

---

## 🏥 Upcoming Features (Day 2+)

- [ ] Authentication (Register/Login with JWT)
- [ ] Doctor availability management
- [ ] Appointment booking with slot locking
- [ ] Email/Push notifications
- [ ] Admin dashboard APIs
- [ ] Swagger/OpenAPI documentation

---

## 👨‍💻 Author

**Abishek N** — Backend Internship @ Schedula
