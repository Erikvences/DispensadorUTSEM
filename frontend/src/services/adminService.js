import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const dashboard = () => {

    return axios.get(`${API}/api/admin/dashboard`);

};

export default {

    dashboard

};