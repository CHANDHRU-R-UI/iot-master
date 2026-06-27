# ⚡ IoT Master

A full-stack IoT Learning Platform — Spring Boot REST API backend + pure HTML/JS frontend + MySQL database.

---

## 📁 Folder Structure

```
iot master final/
├── backend/      → Spring Boot REST API (Maven)
├── frontend/     → HTML + CSS + JS (open with Live Server)
└── database/     → SQL scripts (schema + seed data)
```

---

## 🗄️ Database Setup (Run First)

1. **Start MySQL** (XAMPP / MySQL Workbench / CLI)
2. Run the schema:
   ```sql
   source database/schema.sql
   ```
3. (Optional) Load sample data:
   ```sql
   source database/seed.sql
   ```
   This creates an **admin account**: `admin@iotmaster.com` / `admin123`

---

## 🚀 Backend — Spring Boot (Port 8080)

### Prerequisites
- Java 17+
- Maven 3.8+
- MySQL running on port 3306

### Configure DB credentials
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=root        # ← change if different
```

### Run
```bash
cd backend
mvn spring-boot:run
```

Backend starts at → **http://localhost:8080**

---

## 🌐 Frontend — HTML/JS (Port 5500)

### Option A — VS Code Live Server (Recommended)
1. Open the `frontend/` folder in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. Browser opens at → **http://127.0.0.1:5500/index.html**

### Option B — Python HTTP Server
```bash
cd frontend
python -m http.server 5500
```

---

## 🔗 API Reference

| Endpoint | Method | Description | Auth |
|---|---|---|---|
| `/api/auth/login` | POST | Login (form-urlencoded) | Public |
| `/api/auth/register` | POST | Register (JSON) | Public |
| `/api/auth/logout` | POST | Logout | Public |
| `/api/auth/me` | GET | Current user info | ✅ |
| `/api/dashboard/stats` | GET | Dashboard stats | ✅ |
| `/api/components` | GET | List / search components | ✅ |
| `/api/components/{id}` | GET | Component detail | ✅ |
| `/api/components/categories` | GET | All categories | ✅ |
| `/api/projects` | GET | List / search projects | ✅ |
| `/api/projects/{id}` | GET | Project detail | ✅ |
| `/api/saved` | GET | User's saved components | ✅ |
| `/api/saved/{id}/toggle` | POST | Save/unsave toggle | ✅ |
| `/api/admin/stats` | GET | Admin stats | 🛡️ ADMIN |
| `/api/admin/users` | GET | All users | 🛡️ ADMIN |
| `/api/admin/components` | POST/PUT/DELETE | Component CRUD | 🛡️ ADMIN |
| `/api/admin/projects` | POST/PUT/DELETE | Project CRUD | 🛡️ ADMIN |

---

## 📄 Pages

| File | Description |
|---|---|
| `index.html` | Login / Register |
| `dashboard.html` | Overview with stats |
| `components.html` | Browse & search components |
| `component-detail.html` | Full component info |
| `projects.html` | Browse & search projects |
| `project-detail.html` | Full project guide + source code |
| `profile.html` | Profile & saved components |
| `admin.html` | Admin panel (ADMIN only) |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Spring Boot 3.2, Spring Security, Spring Data JPA |
| Database | MySQL 8.0 |
| Frontend | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| Auth | Spring Security session + CORS |
