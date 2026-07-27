import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, UserPlus } from "lucide-react";

function Register() {

    const navigate = useNavigate();

    const [nombreusu, setNombreusu] = useState("");
    const [apepatusu, setApepatusu] = useState("");
    const [apematusu, setApematusu] = useState("");
    const [matriculausu, setMatriculausu] = useState("");
    const [contrasenausu, setContrasenausu] = useState("");
    const [confirmarContrasena, setConfirmarContrasena] = useState("");

    async function registrarUsuario() {

        if (
            !nombreusu ||
            !apepatusu ||
            !apematusu ||
            !matriculausu ||
            !contrasenausu ||
            !confirmarContrasena
        ) {

            alert("Completa todos los campos.");
            return;

        }

        if (contrasenausu !== confirmarContrasena) {

            alert("Las contraseñas no coinciden.");
            return;

        }

        try {

            const response = await axios.post(

                `${import.meta.env.VITE_API_URL}/api/usuarios/registro`,

                {
                    nombreusu,
                    apepatusu,
                    apematusu,
                    matriculausu,
                    contrasenausu
                }

            );

            alert(response.data.mensaje);

            if (response.data.success) {

                navigate("/login");

            }

        } catch (error) {

    console.log(error);

    console.log(error.response);

    console.log(error.response?.data);

    alert(error.response?.data?.mensaje || error.message);

}

    }

    return (

        <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-100">

            {/* Header */}

            <div className="bg-green-700 text-white rounded-b-[40px] shadow-xl p-8">

                <button

                    onClick={() => navigate("/login")}

                    className="mb-5"

                >

                    <ArrowLeft size={28} />

                </button>

                <h1 className="text-3xl font-bold">

                    Crear cuenta

                </h1>

                <p className="opacity-90 mt-2">

                    Regístrate para utilizar el dispensador.

                </p>

            </div>

            <div className="p-6">

                <div className="bg-white rounded-3xl shadow-lg p-8">

                    <div className="flex justify-center">

                        <UserPlus
                            size={70}
                            className="text-green-700"
                        />

                    </div>

                    <div className="space-y-5 mt-8">

                        <div>

                            <label className="font-semibold">

                                Nombre

                            </label>

                            <input

                                className="w-full border rounded-xl p-3 mt-2"

                                value={nombreusu}

                                onChange={(e) => setNombreusu(e.target.value)}

                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Apellido paterno

                            </label>

                            <input

                                className="w-full border rounded-xl p-3 mt-2"

                                value={apepatusu}

                                onChange={(e) => setApepatusu(e.target.value)}

                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Apellido materno

                            </label>

                            <input

                                className="w-full border rounded-xl p-3 mt-2"

                                value={apematusu}

                                onChange={(e) => setApematusu(e.target.value)}

                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Matrícula

                            </label>

                            <input

                                className="w-full border rounded-xl p-3 mt-2"

                                value={matriculausu}

                                onChange={(e) => setMatriculausu(e.target.value)}

                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Contraseña

                            </label>

                            <input

                                type="password"

                                className="w-full border rounded-xl p-3 mt-2"

                                value={contrasenausu}

                                onChange={(e) => setContrasenausu(e.target.value)}

                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Confirmar contraseña

                            </label>

                            <input

                                type="password"

                                className="w-full border rounded-xl p-3 mt-2"

                                value={confirmarContrasena}

                                onChange={(e) => setConfirmarContrasena(e.target.value)}

                            />

                        </div>

                    </div>

                    <button

                        onClick={registrarUsuario}

                        className="w-full bg-green-700 hover:bg-green-800 transition rounded-xl text-white py-4 mt-8"

                    >

                        Crear cuenta

                    </button>

                    <button

                        onClick={() => navigate("/login")}

                        className="w-full mt-4 border border-green-700 text-green-700 rounded-xl py-4 hover:bg-green-50 transition"

                    >

                        Ya tengo una cuenta

                    </button>

                </div>

            </div>

        </div>

    );

}

export default Register;
