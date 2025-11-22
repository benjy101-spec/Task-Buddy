# TaskBuddy ASP.NET Core API Development Plan

## Overview
Create a backend API for the TaskBuddy on-demand cleaning app using ASP.NET Core, EF Core, and SQL Server. The API will handle services, cleaners, bookings, users, AI recommendations, and more.

## Steps to Complete

### 1. Project Setup
- [ ] Check .NET 9 SDK installation
- [ ] Create new ASP.NET Core Web API project in `api/` directory
- [ ] Add EF Core and SQL Server packages
- [ ] Configure appsettings.json for database connection
- [ ] Set up Swagger for API documentation

### 2. Models and Database
- [ ] Define entity models: User, Service, Cleaner, Booking, Location
- [ ] Create ApplicationDbContext with EF Core
- [ ] Set up database migrations
- [ ] Seed initial data (services, mock cleaners)

### 3. Controllers - Basic CRUD
- [ ] ServicesController: GET /api/services
- [ ] CleanersController: GET /api/cleaners
- [ ] UsersController: POST /api/users/register, POST /api/users/login
- [ ] BookingsController: POST /api/bookings, GET /api/bookings/{id}, PUT /api/bookings/{id}/status

### 4. Authentication and Authorization
- [ ] Implement JWT token authentication
- [ ] Add [Authorize] attributes to protected endpoints
- [ ] Create login/register DTOs and validation

### 5. Advanced Features
- [ ] LocationController: Handle geolocation and reverse geocoding
- [ ] AIService: Integrate Google Gemini for cleaning recommendations
- [ ] NotificationService: Mock push notifications for booking updates
- [ ] PaymentController: Mock payment processing

### 6. Testing and Integration
- [ ] Write unit tests for controllers and services
- [ ] Test API endpoints with Postman/Swagger
- [ ] Update React frontend to use API calls instead of mock data
- [ ] Handle CORS for frontend integration

### 7. Deployment and Documentation
- [ ] Configure production settings
- [ ] Add API documentation
- [ ] Test full integration with React app
