import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AlertCircle, Droplets, LoaderCircle } from "lucide-react";

function Dispensing() {

    const navigate = useNavigate();
    const [estado, setEstado] = useState("EN_PROCESO");

    const clvUsuario = localStorage.getItem("clvUsuario");

    useEffect(() => {

        consultarEstado();

        const intervalo = setInterval(() => {

            consultarEstado();

        }, 2000);

        return () => clearInterval(intervalo);

    }, []);

    async function consultarEstado() {

    try {

        const response = await axios.get(
            `${import.meta.env.VITE_API_URL}/api/sesionqr/activa/${clvUsuario}`
        );

        

        // Ya terminó el proceso
        if (response.status === 204) {

            navigate("/completed");
            return;

        }

        setEstado(response.data.estado);

        if (response.data.estado === "ACTIVA") {

            navigate("/generate-qr");
            return;

        }

        if (response.data.estado === "UTILIZADA") {

            navigate("/completed");
            return;

        }

        if (response.data.estado === "FALLIDA" || response.data.estado === "CANCELADA") {

            navigate("/completed", {
                state: { cancelada: true }
            });
            return;

        }

        // Si es EN_PROCESO no hace nada y sigue mostrando la pantalla.

    } catch (error) {

        console.log(error);

    }

}

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100 flex items-center justify-center">

            <div className="bg-white shadow-2xl rounded-3xl p-10 w-105 text-center">

                {estado === "EN_PAUSA" ? (
                    <>

                        <div className="flex justify-center">

                            <AlertCircle
                                size={70}
                                className="text-yellow-600"
                            />

                        </div>

                        <h1 className="text-3xl font-bold text-yellow-600 mt-6">

                            Dispensado pausado

                        </h1>

                        <p className="text-gray-600 mt-4">

                            Se detectó que retiraste la botella.

                        </p>

                        <p className="text-gray-600 mt-2">

                            Colócala nuevamente para continuar sin reiniciar.

                        </p>

                        <p className="text-sm text-gray-500 mt-5">

                            El proceso se cancelará después de una segunda retirada.

                        </p>

                        <div className="flex justify-center mt-8">

                            <LoaderCircle
                                size={45}
                                className="animate-spin text-yellow-600"
                            />

                        </div>

                    </>
                ) : (
                    <>

                <div className="flex justify-center">

                    <Droplets
                        size={70}
                        className="text-green-700"
                    />

                </div>

                <h1 className="text-3xl font-bold text-green-700 mt-6">

                    Dispensando agua

                </h1>

                <p className="text-gray-600 mt-4">

                    Tu código QR fue validado correctamente.

                </p>

                <p className="text-gray-600 mt-2">

                    El dispensador está llenando tu botella.

                </p>

                <p className="text-gray-600">

                    Por favor espera unos segundos...

                </p>

                <div className="flex justify-center mt-8">

                    <LoaderCircle
                        size={45}
                        className="animate-spin text-green-700"
                    />

                </div>

                <div className="mt-8">

                    <div className="w-full bg-gray-200 rounded-full h-3">

                        <div className="bg-green-700 h-3 rounded-full animate-pulse w-full"></div>

                    </div>

                </div>

                <p className="text-sm text-gray-500 mt-5">

                    ⚠️ No retires la botella hasta que el proceso finalice.

                </p>

                    </>
                )}

            </div>

        </div>

    );

}

export default Dispensing;