import axios from "axios";

const API = `${import.meta.env.VITE_API_URL}/api/usuarios`;

const usuarioService = {

    listar: () => axios.get(API),

    obtener: (id) =>
        axios.get(`${API}/${id}`),

    registrar: (usuario) =>
        axios.post(`${API}/registro`, usuario),

    actualizar: (usuario) =>
        axios.put(API, usuario),

    eliminar: (id) =>
        axios.delete(`${API}/${id}`)

};

export default usuarioService;
