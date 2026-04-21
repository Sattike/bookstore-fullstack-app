# Bookstore Web Application

This workspace contains a complete full-stack bookstore application with:

- `backend/` - Spring Boot 3.5.13, Spring Security, JWT, JPA, MySQL, Maven
- `frontend/` - React + Vite, React Router, Axios, CSS

## Demo Accounts

- Admin: `admin@bookstore.com` / `admin123`
- User: `user@bookstore.com` / `user123`

## Run Backend

1. Create MySQL database or let Spring create it automatically.
2. Update `backend/src/main/resources/application.properties` if your MySQL username/password is different.
3. Run:

```powershell
cd backend
mvn spring-boot:run
```

## Run Frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

Backend URL: `http://localhost:8080`

## Important Files

- Backend main class: `backend/src/main/java/com/bookstore/bookstore/BookstoreApplication.java`
- Security config: `backend/src/main/java/com/bookstore/bookstore/config/SecurityConfig.java`
- JWT service: `backend/src/main/java/com/bookstore/bookstore/config/JwtService.java`
- Frontend app entry: `frontend/src/App.jsx`
- Axios config: `frontend/src/api/axiosInstance.js`

## Database Schema

See `backend/database/bookstore_schema.sql`

## Postman Collection

See `backend/postman/bookstore-postman-collection.json`
