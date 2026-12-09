// UC 9: API configuration supporting Spring Boot REST API (default) and JSON Server fallback
const apiMode = import.meta.env.VITE_API_MODE || 'spring-boot';

const config = {
  apiMode,
  springBootBaseUrl:
    import.meta.env.VITE_SPRING_BOOT_URL || 'http://localhost:8080/employeepayrollservice',
  jsonServerBaseUrl:
    import.meta.env.VITE_JSON_SERVER_URL || 'http://localhost:3001/',
  get baseUrl() {
    return this.apiMode === 'spring-boot' ? this.springBootBaseUrl : this.jsonServerBaseUrl;
  },
};

export default config;
