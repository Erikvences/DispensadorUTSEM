import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [matricula, setMatricula] = useState("");
    const [password, setPassword] = useState("");

    const iniciarSesion = async () => {

        try {

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/auth/login`,
                {
                    matricula,
                    password
                }
            );

            if (response.data.success) {

                // Guardamos los datos del usuario
                localStorage.setItem("nombre", response.data.nombre);
                localStorage.setItem("rol", response.data.rol);
                localStorage.setItem("clvUsuario", response.data.clvUsuario);

                alert("Bienvenido " + response.data.nombre);

                if(response.data.rol === "ROL001"){
                navigate("/admin/dashboard");

                }else{

                navigate("/dashboard");

                }

            } else {

                toast.success(response.data.mensaje);

            }

        } catch(error){

    console.log(error);

    console.log(error.response);

    console.log(error.message);

}

    };

    return (

        <div className="min-h-screen bg-green-700 flex justify-center items-center">

            <div className="bg-white rounded-2xl shadow-xl p-10 w-96">

                <h1 className="text-3xl font-bold text-center text-green-700">

                    💧 Dispensador UTSEM

                </h1>

                <p className="text-center text-gray-500 mt-2">

                    Sistema Inteligente de Agua

                </p>

                <input
                    className="w-full border rounded-lg p-3 mt-8"
                    placeholder="Matrícula"
                    value={matricula}
                    onChange={(e)=>setMatricula(e.target.value)}
                />

                <input
                    className="w-full border rounded-lg p-3 mt-4"
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <button
                    onClick={iniciarSesion}
                    className="w-full bg-green-700 text-white rounded-lg py-3 mt-6 hover:bg-green-800 transition">

                    Iniciar sesión

                </button>
                <p className="text-center mt-6 text-gray-500">

    ¿No tienes una cuenta?

</p>

                <button
                    onClick={() => navigate("/register")}
                    className="w-full mt-3 border border-green-700 text-green-700 rounded-lg py-3 hover:bg-green-50 transition"
                >
                    Registrarse
                </button>

            </div>

        </div>

    );

}

export default Login;
