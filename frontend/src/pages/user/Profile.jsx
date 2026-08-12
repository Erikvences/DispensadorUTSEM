import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Save } from "lucide-react";
import axios from "axios";
import { normalizarTexto, validarApellidoMaterno, validarNombre, obtenerMensajeError } from "../../utils/validaciones";

function Profile() {

    const navigate = useNavigate();

    const clvUsuario = localStorage.getItem("clvUsuario");

    const [usuario, setUsuario] = useState({
    nombreusu:"",
    apepatusu:"",
    apematusu:"",
    matriculausu:"",
    clvRol:"",
    estadousu:""
});
    const [errores, setErrores] = useState({});
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        const cargarUsuario = async () => {
            try {
                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/api/usuarios/${clvUsuario}`
                );

                setUsuario(response.data);
            } catch (error) {
                console.log(error);
                alert("No fue posible obtener el perfil.");
            }
        };

        cargarUsuario();
    }, [clvUsuario]);

    if (!usuario) {

        return (

            <div className="min-h-screen flex justify-center items-center">

                Cargando...

            </div>

        );

    }

    function validarPerfil() {
        const siguienteErrores = {};
        const nombreError = validarNombre(usuario.nombreusu);
        const apePatError = validarNombre(usuario.apepatusu);
        const apeMatError = validarApellidoMaterno(usuario.apematusu);

        if (nombreError) siguienteErrores.nombreusu = nombreError;
        if (apePatError) siguienteErrores.apepatusu = apePatError;
        if (apeMatError) siguienteErrores.apematusu = apeMatError;

        setErrores(siguienteErrores);
        return Object.keys(siguienteErrores).length === 0;
    }

    async function guardarCambios(){

    if (!validarPerfil()) return;

    try{

        setGuardando(true);

        await axios.put(

            `${import.meta.env.VITE_API_URL}/api/usuarios`,

            {
                ...usuario,
                nombreusu: normalizarTexto(usuario.nombreusu),
                apepatusu: normalizarTexto(usuario.apepatusu),
                apematusu: normalizarTexto(usuario.apematusu)
            }

        );

        alert("Perfil actualizado correctamente.");

    }catch(error){

        alert(obtenerMensajeError(error, "No fue posible actualizar."));

    } finally {
        setGuardando(false);
    }

}

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100">

            {/* Header */}

            <div className="bg-green-700 text-white rounded-b-[40px] shadow-xl p-8">

                <button

                    onClick={() => navigate("/dashboard")}

                    className="mb-5"

                >

                    <ArrowLeft size={28}/>

                </button>

                <h1 className="text-3xl font-bold">

                    Mi Perfil

                </h1>

            </div>

            <div className="p-6">

                <div className="bg-white rounded-3xl shadow-lg p-8">

                    <div className="flex flex-col items-center">

                        <User

                            size={90}

                            className="text-green-700"

                        />

                        <h2 className="text-2xl font-bold mt-4">

                            {usuario.nombreusu} {usuario.apepatusu}

                        </h2>

                    </div>

                    <div className="mt-8 space-y-5">

                        <div>

                            <label className="font-semibold">

                                Nombre

                            </label>

                            <input

                                className={`w-full border rounded-xl p-3 mt-2 ${errores.nombreusu ? "border-red-500" : "border-gray-300"}`}

                                value={usuario.nombreusu}

onChange={(e)=>{
setUsuario({
    ...usuario,
    nombreusu:e.target.value
});
setErrores((prev)=>({...prev, nombreusu:""}));
}}

                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Apellido paterno

                            </label>

                            <input

                                className={`w-full border rounded-xl p-3 mt-2 ${errores.apepatusu ? "border-red-500" : "border-gray-300"}`}

                                value={usuario.apepatusu}

onChange={(e)=>{
setUsuario({
    ...usuario,
    apepatusu:e.target.value
});
setErrores((prev)=>({...prev, apepatusu:""}));
}}

                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Apellido materno

                            </label>

                            <input

                                className={`w-full border rounded-xl p-3 mt-2 ${errores.apematusu ? "border-red-500" : "border-gray-300"}`}

                                value={usuario.apematusu}

                                onChange={(e)=>{
                                setUsuario({
                                    ...usuario,
                                    apematusu:e.target.value
                                });
                                setErrores((prev)=>({...prev, apematusu:""}));
                                }}


                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Matrícula

                            </label>

                            <input

                                className="w-full border rounded-xl p-3 mt-2 bg-gray-100"

                                value={usuario.matriculausu}

                                readOnly

                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Rol

                            </label>

                            <input

                                className="w-full border rounded-xl p-3 mt-2 bg-gray-100"

                                value={usuario.clvRol}

                                readOnly

                            />

                        </div>

                        <div>

                            <label className="font-semibold">

                                Estado

                            </label>

                            <input

                                className="w-full border rounded-xl p-3 mt-2 bg-gray-100"

                                value={usuario.estadousu}

                                readOnly

                            />

                        </div>

                    </div>

                    <button

                        className="w-full bg-green-700 hover:bg-green-800 transition rounded-xl text-white py-4 mt-8 flex justify-center items-center gap-3 disabled:opacity-60"

                        onClick={guardarCambios}
                        disabled={guardando}
                    >

                        <Save/>

                        {guardando ? "Guardando..." : "Guardar cambios"}

                    </button>

                    <button

    onClick={() => navigate("/change-password")}

    className="w-full bg-white rounded-xl shadow p-4 hover:bg-green-50 transition"

>

    🔒 Cambiar contraseña

</button>

                </div>

            </div>

        </div>

    );

}

export default Profile;
