# 🏗️ Construction Management API (Backend)

Secure REST API built with Node.js, Express, and MySQL for managing construction users, projects, and daily progress reports.

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **ORM:** Sequelize
- **Auth:** JWT (JSON Web Tokens) & Bcryptjs

## 🚀 Setup Instructions

1. **Database Setup:**
   - Import the provided `schema.sql` into your MySQL instance (via Workbench or CLI).
   - Ensure the database `construction_db` is created.

2. **Environment Configuration:**
   - Create a `.env` file in the root directory:
     ```env
     PORT=5000
     DB_NAME=construction_db
     DB_USER=root
     DB_PASS=your_password
     DB_HOST=localhost
     JWT_SECRET=lucky_intern_task_secret
     ```

3. **Install & Run:**
   ```bash
   npm install
   node server.js
   ```
