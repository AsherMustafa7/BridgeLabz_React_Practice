# Feature 07 — Employee Payroll React App (UC 1–UC 8)

Full Client-Server **Employee Payroll React Application** built with React Router, Axios, SCSS, and JSON Server:

- **UC 1**: App structure and routing setup (`src/App.jsx`).
- **UC 2**: `src/components/payroll-form/payroll-form.jsx` & `payroll-form.scss` — Add Employee Payroll form (Name, Profile Avatar, Gender, Department checkboxes, Salary, Start Date, Notes, validation).
- **UC 3**: Submit handler and `EmployeeService.addEmployee()` (`src/services/employee-service.js`).
- **UC 4**: `AxiosService` (`src/services/axios-service.js`) & `config.js` (`http://localhost:3001/`) for REST API calls to JSON Server (`db.json`).
- **UC 5**: Visual success and error status banners based on API responses.
- **UC 6**: `Home` (`src/components/home/home.jsx`) & `Display` (`src/components/display/display.jsx`) components showing all employees, count badge, search filter, and `+ Add User` button.
- **UC 7**: Update existing employee via `/payroll-form/:id` and `PUT /employee/:id`.
- **UC 8**: Delete employee via `DELETE /employee/:id` directly from the dashboard table.

## Run Locally
```bash
# Terminal 1: Start JSON Server backend on port 3001
npm run server

# Terminal 2: Start Vite React dev server
npm run dev
```
