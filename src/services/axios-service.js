import axios from 'axios';

class AxiosService {
  postService(url = '', payload = null, tokenRequired = false, httpOptions = null) {
    return axios.post(url, payload, tokenRequired ? httpOptions : undefined);
  }

  getService(url = '', tokenRequired = false, httpOptions = null) {
    return axios.get(url, tokenRequired ? httpOptions : undefined);
  }

  putService(url = '', payload = null, tokenRequired = false, httpOptions = null) {
    return axios.put(url, payload, tokenRequired ? httpOptions : undefined);
  }

  deleteService(url = '', tokenRequired = false, httpOptions = null) {
    return axios.delete(url, tokenRequired ? httpOptions : undefined);
  }
}

export default new AxiosService();
