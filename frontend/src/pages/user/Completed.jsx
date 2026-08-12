import { CheckCircle } from "lucide-react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Completed() {

    const navigate = useNavigate();
    const location = useLocation();
    const cancelada = location.state?.cancelada === true;

    useEffect(() => {

        const timer = setTimeout(() => {

            navigate("/dashboard");

        }, 3000);

        return () => clearTimeout(timer);

    }, []);

    return (

        <div className="min-h-screen bg-linear-to-b from-green-50 to-slate-100 flex items-center justify-center">

            <div className="bg-white shadow-2xl rounded-3xl p-10 w-107.5 text-center">

                <CheckCircle
                    size={80}
                    className={`mx-auto ${cancelada ? "text-yellow-600" : "text-green-600"}`}
                />

                <h1 className={`text-3xl font-bold mt-6 ${cancelada ? "text-yellow-600" : "text-green-700"}`}>

                    {cancelada ? "Proceso cancelado" : "¡Llenado completado!"}

                </h1>

                <p className="text-gray-600 mt-4">

                    {cancelada
                        ? "El proceso terminó porque la botella fue retirada nuevamente."
                        : "Tu botella fue llenada correctamente."}

                </p>

                <p className="text-gray-600">

                    {cancelada
                        ? "Puedes iniciar un nuevo proceso cuando estés listo."
                        : "Gracias por utilizar el dispensador inteligente."}

                </p>

                <p className="text-sm text-gray-500 mt-8">

                    Regresando al inicio...

                </p>

            </div>

        </div>

    );

}

export default Completed;