import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Droplets } from "lucide-react";
import axios from "axios";
import { normalizarTexto, obtenerMensajeError } from "../../utils/validaciones";

function SelectQuantity() {

    const navigate = useNavigate();

    const clvUsuario = localStorage.getItem("clvUsuario");
    const [generando, setGenerando] = useState(false);
    const [litrosSeleccionados, setLitrosSeleccionados] = useState(null);

    const seleccionarCantidad = async (litros) => {
        if (generando) return;

        const usuario = normalizarTexto(clvUsuario);
        if (!usuario) {
            alert("No fue posible identificar al usuario.");
            return;
        }

        if (litros !== 1 && litros !== 1.5) {
            alert("Solo se permiten 1 litro o 1.5 litros.");
            return;
        }

        setGenerando(true);
        setLitrosSeleccionados(litros);

        try {

            await axios.post(
                `${import.meta.env.VITE_API_URL}/api/sesionqr/generar`,
                {
                    clvUsuario: usuario,
                    litros
                }
            );

            navigate("/qr");

        } catch (error) {

            console.error(error);

            alert(obtenerMensajeError(error, "No fue posible generar la sesión."));

        } finally {

            setGenerando(false);
            setLitrosSeleccionados(null);

        }

    };

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100">

            <div className="bg-green-700 text-white p-6 rounded-b-3xl shadow-lg">

                <button
                    onClick={() => navigate("/dashboard")}
                    className="mb-4"
                >
                    <ArrowLeft />
                </button>

                <h1 className="text-3xl font-bold">

                    Selecciona la cantidad

                </h1>

            </div>

            <div className="p-6 space-y-5">

                <button

                    onClick={() => seleccionarCantidad(1)}
                    disabled={generando}

                    className="bg-white w-full rounded-3xl shadow-lg p-8 hover:scale-105 transition disabled:opacity-60 disabled:hover:scale-100"

                >

                    <Droplets
                        size={60}
                        className="mx-auto text-green-700"
                    />

                    <h2 className="text-3xl font-bold mt-4">

                        {generando && litrosSeleccionados === 1 ? "Generando QR..." : "1 Litro"}

                    </h2>

                </button>

                <button

                    onClick={() => seleccionarCantidad(1.5)}
                    disabled={generando}

                    className="bg-white w-full rounded-3xl shadow-lg p-8 hover:scale-105 transition disabled:opacity-60 disabled:hover:scale-100"

                >

                    <Droplets
                        size={60}
                        className="mx-auto text-green-700"
                    />

                    <h2 className="text-3xl font-bold mt-4">

                        {generando && litrosSeleccionados === 1.5 ? "Generando QR..." : "1.5 Litros"}

                    </h2>

                </button>

            </div>

        </div>

    );

}

export default SelectQuantity;
