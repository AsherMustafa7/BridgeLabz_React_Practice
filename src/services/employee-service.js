import config from '../config/config';
import AxiosService from './axios-service';

// Map UI employee object -> Spring Boot EmployeePayrollDTO
function toSpringBootDTO(data) {
  return {
    name: data.name,
    salary: Number(data.salary),
    gender: data.gender,
    startDate: data.startDate,
    note: data.notes || data.note || '',
    profilePic: data.profileUrl || data.profilePic || 'profile-1',
    departments: data.departMent || data.departments || [],
  };
}

// Normalize Spring Boot EmployeePayrollData (or JSON Server record) -> UI model
function normalizeEmployee(emp) {
  if (!emp) return null;
  return {
    id: emp.employeeId ?? emp.id,
    name: emp.name || '',
    gender: emp.gender || '',
    departMent: emp.departments || emp.departMent || emp.departMentValue || [],
    salary: emp.salary ?? '',
    startDate: emp.startDate || '',
    notes: emp.note ?? emp.notes ?? '',
    profileUrl: emp.profilePic || emp.profileUrl || 'profile-1',
  };
}

// Unwrap Spring Boot ResponseDTO ({ message, data }) or plain JSON Server response
function unwrapResponse(res) {
  return res?.data?.data !== undefined ? res.data.data : res?.data;
}

export default class EmployeeService {
  apiMode = config.apiMode;
  baseUrl = config.baseUrl;

  // UC 9: Spring Boot POST /create | JSON Server POST /employee
  async addEmployee(data) {
    if (this.apiMode === 'spring-boot') {
      const res = await AxiosService.postService(
        `${this.baseUrl}/create`,
        toSpringBootDTO(data)
      );
      return normalizeEmployee(unwrapResponse(res));
    }
    const res = await AxiosService.postService(`${this.baseUrl}employee`, data);
    return normalizeEmployee(res.data);
  }

  // UC 9: Spring Boot GET / | JSON Server GET /employee
  async getAllEmployee() {
    if (this.apiMode === 'spring-boot') {
      const res = await AxiosService.getService(`${this.baseUrl}/`);
      const list = unwrapResponse(res);
      return Array.isArray(list) ? list.map(normalizeEmployee) : [];
    }
    const res = await AxiosService.getService(`${this.baseUrl}employee`);
    return Array.isArray(res.data) ? res.data.map(normalizeEmployee) : [];
  }

  // UC 9: Spring Boot GET /get/:id | JSON Server GET /employee/:id
  async getEmployee(id) {
    if (this.apiMode === 'spring-boot') {
      const res = await AxiosService.getService(`${this.baseUrl}/get/${id}`);
      return normalizeEmployee(unwrapResponse(res));
    }
    const res = await AxiosService.getService(`${this.baseUrl}employee/${id}`);
    return normalizeEmployee(res.data);
  }

  // UC 9: Spring Boot PUT /update/:id | JSON Server PUT /employee/:id
  async updateEmployee(id, data) {
    if (this.apiMode === 'spring-boot') {
      const res = await AxiosService.putService(
        `${this.baseUrl}/update/${id}`,
        toSpringBootDTO(data)
      );
      return normalizeEmployee(unwrapResponse(res));
    }
    const res = await AxiosService.putService(`${this.baseUrl}employee/${id}`, data);
    return normalizeEmployee(res.data);
  }

  // UC 9: Spring Boot DELETE /delete/:id | JSON Server DELETE /employee/:id
  async deleteEmployee(id) {
    if (this.apiMode === 'spring-boot') {
      return AxiosService.deleteService(`${this.baseUrl}/delete/${id}`);
    }
    return AxiosService.deleteService(`${this.baseUrl}employee/${id}`);
  }
}
