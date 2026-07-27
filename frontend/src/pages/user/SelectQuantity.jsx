import { useNavigate } from "react-router-dom";
import { ArrowLeft, Droplets } from "lucide-react";
import axios from "axios";

function SelectQuantity() {

    const navigate = useNavigate();

    const clvUsuario = localStorage.getItem("clvUsuario");

    const seleccionarCantidad = async (litros) => {

        try {

            await axios.post(
                `${import.meta.env.VITE_API_URL}/api/sesionqr/generar`,
                {
                    clvUsuario,
                    litros
                }
            );

            navigate("/qr");

        } catch (error) {

            console.error(error);

            alert("No fue posible generar la sesión.");

        }

    };

    return (

        <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-100">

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

                    className="bg-white w-full rounded-3xl shadow-lg p-8 hover:scale-105 transition"

                >

                    <Droplets
                        size={60}
                        className="mx-auto text-green-700"
                    />

                    <h2 className="text-3xl font-bold mt-4">

                        1 Litro

                    </h2>

                </button>

                <button

                    onClick={() => seleccionarCantidad(1.5)}

                    className="bg-white w-full rounded-3xl shadow-lg p-8 hover:scale-105 transition"

                >

                    <Droplets
                        size={60}
                        className="mx-auto text-green-700"
                    />

                    <h2 className="text-3xl font-bold mt-4">

                        1.5 Litros

                    </h2>

                </button>

            </div>

        </div>

    );

}

export default SelectQuantity;
