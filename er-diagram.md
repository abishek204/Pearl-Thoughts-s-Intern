# Schedula ER Diagram

## Entity Relationship Diagram

```mermaid
erDiagram
    USER {
        uuid id PK
        string email UK
        string password
        enum role "patient|doctor|admin"
        boolean isActive
        timestamp createdAt
        timestamp updatedAt
    }

    PATIENT {
        uuid id PK
        uuid userId FK
        string name
        string phone
        date dateOfBirth
        enum gender "male|female|other"
        string address
        timestamp createdAt
        timestamp updatedAt
    }

    DOCTOR {
        uuid id PK
        uuid userId FK
        string name
        string specialization
        string bio
        string phone
        string profileImageUrl
        decimal consultationFee
        boolean isVerified
        boolean isAvailable
        timestamp createdAt
        timestamp updatedAt
    }

    SLOT {
        uuid id PK
        uuid doctorId FK
        date date
        time startTime
        time endTime
        boolean isAvailable
        timestamp createdAt
        timestamp updatedAt
    }

    APPOINTMENT {
        uuid id PK
        uuid patientId FK
        uuid slotId FK
        enum status "pending|confirmed|cancelled|rescheduled|completed"
        string reason
        string notes
        timestamp createdAt
        timestamp updatedAt
    }

    NOTIFICATION {
        uuid id PK
        uuid userId FK
        string message
        enum type "appointment_booked|confirmed|cancelled|rescheduled|reminder|general"
        boolean isRead
        timestamp createdAt
    }

    USER ||--o| PATIENT : "has one"
    USER ||--o| DOCTOR : "has one"
    USER ||--o{ NOTIFICATION : "receives many"
    DOCTOR ||--o{ SLOT : "has many"
    PATIENT ||--o{ APPOINTMENT : "books many"
    SLOT ||--o| APPOINTMENT : "booked by one"
```

---

## Relationships Summary

| Relationship | Type | Description |
|---|---|---|
| User → Patient | One-to-One | A user account maps to one patient profile |
| User → Doctor | One-to-One | A user account maps to one doctor profile |
| User → Notification | One-to-Many | A user receives multiple notifications |
| Doctor → Slot | One-to-Many | A doctor has multiple availability time slots |
| Patient → Appointment | One-to-Many | A patient can have multiple appointments |
| Slot → Appointment | One-to-One | Each slot can only be booked once |

---

## Design Decisions

1. **Separate User entity** — Authentication credentials are separated from profile data (Patient/Doctor). This allows clean role management and future OAuth integration.

2. **Slot-based appointments** — Doctors define time slots; patients book from available slots. This prevents double-booking at the database level via the One-to-One constraint.

3. **UUID primary keys** — All entities use UUIDs for security (non-guessable IDs) and distributed system compatibility.

4. **Soft state via isActive/isAvailable** — Rather than deleting records, users and doctors can be deactivated, preserving historical data.

5. **Notification types as enum** — Structured notification types allow the frontend to render icons/colors based on notification category.

---

## Tables & Foreign Keys

| Table | Foreign Key | References | Constraint |
|---|---|---|---|
| `patients` | `userId` | `users.id` | UNIQUE (1:1) |
| `doctors` | `userId` | `users.id` | UNIQUE (1:1) |
| `slots` | `doctorId` | `doctors.id` | ON DELETE CASCADE |
| `appointments` | `patientId` | `patients.id` | ON DELETE CASCADE |
| `appointments` | `slotId` | `slots.id` | UNIQUE, ON DELETE SET NULL |
| `notifications` | `userId` | `users.id` | ON DELETE CASCADE |
