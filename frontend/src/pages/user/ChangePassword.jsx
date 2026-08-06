import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";

function ChangePassword() {

    const navigate = useNavigate();

    const clvUsuario = localStorage.getItem("clvUsuario");
    const rol = localStorage.getItem("rol");

    const [passwordActual, setPasswordActual] = useState("");
    const [passwordNueva, setPasswordNueva] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");

    const [mostrarActual, setMostrarActual] = useState(false);
    const [mostrarNueva, setMostrarNueva] = useState(false);
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

    const [loading, setLoading] = useState(false);

    async function cambiarPassword() {

        if (
            passwordActual === "" ||
            passwordNueva === "" ||
            confirmarPassword === ""
        ) {

            alert("Completa todos los campos.");

            return;

        }

        if (passwordNueva.length < 8) {

            alert("La nueva contraseña debe tener mínimo 8 caracteres.");

            return;

        }

        if (passwordNueva !== confirmarPassword) {

            alert("Las contraseñas no coinciden.");

            return;

        }

        if (passwordNueva === passwordActual) {

            alert("La nueva contraseña debe ser diferente a la actual.");

            return;

        }

        try {

            setLoading(true);

            const response = await axios.post(

                `${import.meta.env.VITE_API_URL}/api/usuarios/cambiar-password`,

                {

                    clvUsuario,

                    passwordActual,

                    passwordNueva,

                    confirmarPassword

                }

            );

            alert(response.data.mensaje);

            localStorage.clear();

            navigate("/login");

        } catch (error) {

            if (error.response) {

                alert(error.response.data.mensaje);

            } else {

                alert("No fue posible conectar con el servidor.");

            }

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-100">

            <div className="bg-green-700 text-white p-6 rounded-b-3xl shadow-lg">

                <button
                    onClick={() => (rol === "ROL001" ? navigate("/admin/dashboard") : navigate("/dashboard"))}
                    className="mb-4"
                >
                    <ArrowLeft />
                </button>

                <h1 className="text-3xl font-bold">

                    Cambiar contraseña

                </h1>

                <p className="opacity-90">

                    Actualiza la contraseña de tu cuenta.

                </p>

            </div>

            <div className="flex justify-center mt-10">

                <div className="bg-white shadow-xl rounded-3xl p-8 w-[450px]">

                    <div className="flex justify-center mb-6">

                        <Lock
                            size={70}
                            className="text-green-700"
                        />

                    </div>

                    {/* CONTRASEÑA ACTUAL */}

                    <label className="font-semibold">

                        Contraseña actual

                    </label>

                    <div className="relative mt-2 mb-5">

                        <input

                            type={mostrarActual ? "text" : "password"}

                            className="w-full border rounded-xl p-3 pr-12"

                            value={passwordActual}

                            onChange={(e) =>
                                setPasswordActual(e.target.value)
                            }

                        />

                        <button

                            type="button"

                            onClick={() =>
                                setMostrarActual(!mostrarActual)
                            }

                            className="absolute right-3 top-3"

                        >

                            {

                                mostrarActual ?

                                <EyeOff size={22}/> :

                                <Eye size={22}/>

                            }

                        </button>

                    </div>

                    {/* NUEVA */}

                    <label className="font-semibold">

                        Nueva contraseña

                    </label>

                    <div className="relative mt-2 mb-5">

                        <input

                            type={mostrarNueva ? "text" : "password"}

                            className="w-full border rounded-xl p-3 pr-12"

                            value={passwordNueva}

                            onChange={(e) =>
                                setPasswordNueva(e.target.value)
                            }

                        />

                        <button

                            type="button"

                            onClick={() =>
                                setMostrarNueva(!mostrarNueva)
                            }

                            className="absolute right-3 top-3"

                        >

                            {

                                mostrarNueva ?

                                <EyeOff size={22}/> :

                                <Eye size={22}/>

                            }

                        </button>

                    </div>

                    {/* CONFIRMAR */}

                    <label className="font-semibold">

                        Confirmar contraseña

                    </label>

                    <div className="relative mt-2">

                        <input

                            type={mostrarConfirmar ? "text" : "password"}

                            className="w-full border rounded-xl p-3 pr-12"

                            value={confirmarPassword}

                            onChange={(e) =>
                                setConfirmarPassword(e.target.value)
                            }

                        />

                        <button

                            type="button"

                            onClick={() =>
                                setMostrarConfirmar(!mostrarConfirmar)
                            }

                            className="absolute right-3 top-3"

                        >

                            {

                                mostrarConfirmar ?

                                <EyeOff size={22}/> :

                                <Eye size={22}/>

                            }

                        </button>

                    </div>

                    <button

                        onClick={cambiarPassword}

                        disabled={loading}

                        className="mt-8 w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl text-lg font-semibold transition"

                    >

                        {

                            loading ?

                            "Guardando..." :

                            "Guardar cambios"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}

export default ChangePassword;