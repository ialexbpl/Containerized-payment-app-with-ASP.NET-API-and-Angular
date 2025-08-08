# Containerized Payment App with ASP.NET API and Angular

A full-stack payment application built with **ASP.NET Core Web API** and **Angular**, containerized using **Docker** for easy deployment and scalability.  
The project demonstrates how to run both the backend API and the frontend Angular app in separate containers, connected via Docker Compose.

---

## 🚀 Features

- **ASP.NET Core Web API** – Backend service handling payment logic.
- **Angular Frontend** – User-friendly interface to interact with the payment API.
- **Dockerized Architecture** – Runs both frontend and backend in isolated containers.
- **Nginx** – Serves the production Angular build.
- **Cross-container Networking** – Backend and frontend communicate via a shared Docker network.
- **Environment-based Configuration** – Easily switch between development and production setups.

---

## 📂 Project Structure

├── PaymentAppAngularUI # Angular frontend project
├── Payment_PracticeAPI # ASP.NET Core Web API backend
├── docker-compose.yml # Defines multi-container setup
└── README.md


---

## 🛠️ Technologies Used

- **Backend:** ASP.NET Core 7 / C#
- **Frontend:** Angular 16, TypeScript
- **Web Server:** Nginx
- **Containerization:** Docker, Docker Compose
- **Build Tools:** Node.js, .NET SDK

---

## 🐳 Running with Docker


### 1️⃣ Build and start the containers

```bash
docker compose up --build

2️⃣ Access the services
Frontend (Angular + Nginx): http://localhost:4200

Backend API (ASP.NET Core): http://localhost:5073

🔒 Environment Variables
Before running in production, update appsettings.json (Devconnection) in the API with your real credentials or use environment variables to avoid storing sensitive data in the repo.
