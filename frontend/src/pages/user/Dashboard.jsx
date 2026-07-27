import {
    Droplets,
    QrCode,
    User,
    LogOut,
    CircleCheckBig
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import axios from "axios";

function Dashboard() {

    const navigate = useNavigate();

    const nombre = localStorage.getItem("nombre");
    const clvUsuario = localStorage.getItem("clvUsuario");

    const [tieneQR, setTieneQR] = useState(false);
    const [dispensador, setDispensador] = useState(null);
    const timeoutRef = useRef(null);

    const fecha = new Date().toLocaleDateString("es-MX", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

   useEffect(() => {

    verificarSesion();

    return () => {

        if (timeoutRef.current) {

            clearTimeout(timeoutRef.current);

        }

    };

}, []);

    async function verificarSesion() {

    try {

        const response = await axios.get(
            `${import.meta.env.VITE_API_URL}/api/sesionqr/activa/${clvUsuario}`
        );

        // Si no hay contenido (204)
        if (!response.data) {

            setTieneQR(false);
            return;

        }

        setTieneQR(true);

        const fechaExpiracion = new Date(response.data.fechaExpiracion);

        const tiempoRestante =
            fechaExpiracion.getTime() - Date.now();

        if (timeoutRef.current) {

            clearTimeout(timeoutRef.current);

        }

        if (tiempoRestante > 0) {

            timeoutRef.current = setTimeout(() => {

                setTieneQR(false);

            }, tiempoRestante);

        }

    } catch (error) {

        setTieneQR(false);

    }

}

    async function irAlQR() {

    try {

        const response = await axios.get(
            `${import.meta.env.VITE_API_URL}/api/sesionqr/activa/${clvUsuario}`
        );

        if (!response.data) {

            navigate("/select-quantity");
            return;

        }

        navigate("/qr");

    } catch (error) {

        navigate("/select-quantity");

    }

}

    function cerrarSesion() {

        localStorage.clear();

        navigate("/login");

    }

    async function obtenerDispensador() {

    try {

        const response = await axios.get(
            `${import.meta.env.VITE_API_URL}/api/dispensador`
        );

        setDispensador(response.data);

    } catch (error) {

        console.log(error);

    }

}

useEffect(() => {

    verificarSesion();

    obtenerDispensador();

    return () => {

        if (timeoutRef.current) {

            clearTimeout(timeoutRef.current);

        }

    };

}, []);


    return (

        <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-100">

            {/* Header */}

            <div className="bg-green-700 text-white rounded-b-[40px] shadow-xl p-8">

                <h1 className="text-3xl font-bold">

                     Dispensador UTSEM

                </h1>

                <p className="mt-3 text-lg">

                    Hola, <strong>{nombre}</strong> 

                </p>

                <p className="opacity-80 text-sm">

                    {fecha}

                </p>

            </div>

            <div className="p-6">

                {/* Estado */}

                <div className="bg-white rounded-3xl shadow-md p-5 mb-5">

                    <div className="flex items-center gap-4">

                        <CircleCheckBig
                            size={45}
                            className="text-green-600"
                        />

                        <div>

                           <h2 className="font-bold text-2xl">

                                {dispensador?.estado}

                            </h2>

                            <p className="text-gray-500">

                                {dispensador?.nombre}

                            </p>

                            <p className="text-gray-400 text-sm mt-1">

                                📍 {dispensador?.ubicacion}

                            </p>

                        </div>

                    </div>

                </div>

                {/* Nivel */}

                <div className="bg-white rounded-3xl shadow-md p-5 mb-5">

                    <div className="flex items-center gap-4">

                        <Droplets
                            size={45}
                            className="text-blue-500"
                        />

                        <div className="w-full">

                            <div className="flex justify-between">

                                <h2 className="font-bold text-lg">

                                    Nivel del tanque

                                </h2>

                                <span className="font-bold text-green-700">

                                   {

                                    dispensador ?

                                    Math.round(

                                    (dispensador.volumenActual /

                                    dispensador.capacidadLitros)

                                    *100

                                    )

                                    :

                                    0

                                    }%
                                </span>

                            </div>

                            <div className="w-full bg-gray-200 rounded-full h-4 mt-4">

                                <div
                                    className="bg-green-600 h-4 rounded-full"
                                    style={{

                                    width:

                                    `${dispensador

                                    ?

                                    Math.round(

                                    (dispensador.volumenActual /

                                    dispensador.capacidadLitros)

                                    *100

                                    )

                                    :

                                    0}%`

                                    }}
                                />

                            </div>
                            <p className="text-sm text-gray-500 mt-3">

    {dispensador?.volumenActual} / {dispensador?.capacidadLitros} Litros

</p>
<p className="text-xs text-gray-400 mt-1">

    Última actualización: 

    {

        dispensador

        ?

        new Date(
            dispensador.fechaActualizacion
        ).toLocaleString()

        :

        "--"

    }

</p>

                        </div>

                    </div>

                </div>

                {/* Información */}

                <div className="bg-blue-50 border border-blue-200 rounded-3xl p-5 mb-6">

                    <h2 className="font-bold text-blue-800">

                        📱 Estado del código QR

                    </h2>

                    {

                        tieneQR ?

                            <p className="text-green-700 mt-2 font-semibold">

                                ✅ Ya tienes un código QR activo.

                            </p>

                            :

                            <p className="text-blue-700 mt-2">

                                Aún no has generado un código QR.

                            </p>

                    }

                </div>

                {/* Botón principal */}

                <button

                    onClick={irAlQR}

                    className="w-full bg-green-700 hover:bg-green-800 transition rounded-3xl p-6 text-white"

                >

                    <div className="flex justify-center items-center gap-3">

                        <QrCode size={30} />

                        <span className="text-xl font-bold">

                            {tieneQR ? "Ver mi QR" : "Generar QR"}

                        </span>

                    </div>

                    <p className="text-green-100 mt-2 text-sm">

                        {

                            tieneQR ?

                                "Continúa con tu sesión actual."

                                :

                                "Autorizar una nueva dispensación."

                        }

                    </p>

                </button>

                {/* Acciones */}

                <div className="grid grid-cols-2 gap-5 mt-8">

                    <button

onClick={() => navigate("/profile")}

className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition"

>

<User

className="mx-auto text-green-700"

size={45}

/>

<p className="mt-4 font-semibold">

Perfil

</p>

</button>

                    <button

                        onClick={cerrarSesion}

                        className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition"

                    >

                        <LogOut
                            className="mx-auto text-red-600"
                            size={45}
                        />

                        <p className="mt-4 font-semibold">

                            Cerrar sesión

                        </p>

                    </button>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;
