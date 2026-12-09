# Feature 08 — Spring Boot REST API Integration (UC 9)

Implementation of **UC 9**: Replacing JSON Server REST API calls with the **Spring Boot Employee Payroll REST API** built in the Backend stage.

## REST Endpoints Integrated (`src/services/employee-service.js`)
Default Base URL: `http://localhost:8080/employeepayrollservice` (configurable via `.env`):

| Operation | HTTP Method | Spring Boot Endpoint |
| :--- | :--- | :--- |
| Get All Employees | `GET` | `/employeepayrollservice/` |
| Get Employee by ID | `GET` | `/employeepayrollservice/get/{id}` |
| Create Employee | `POST` | `/employeepayrollservice/create` |
| Update Employee | `PUT` | `/employeepayrollservice/update/{id}` |
| Delete Employee | `DELETE` | `/employeepayrollservice/delete/{id}` |

## Key Enhancements
- **DTO & Response Normalization**: Maps React form fields to Spring Boot `EmployeePayrollDTO` (`name`, `salary`, `gender`, `startDate`, `note`, `profilePic`, `departments`) and unwraps Spring Boot `ResponseDTO` (`{ message, data }`).
- **Environment Switching**: Copy `.env.example` to `.env` to toggle between `VITE_API_MODE=spring-boot` (default) and `VITE_API_MODE=json-server`.
- **CORS Note**: Ensure your Spring Boot controller includes `@CrossOrigin(origins = "http://localhost:5173")` when running Vite locally.
