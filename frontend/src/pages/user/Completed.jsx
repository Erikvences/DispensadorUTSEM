import { CheckCircle } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Completed() {

    const navigate = useNavigate();

    useEffect(() => {

        const timer = setTimeout(() => {

            navigate("/dashboard");

        }, 3000);

        return () => clearTimeout(timer);

    }, []);

    return (

        <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-100 flex items-center justify-center">

            <div className="bg-white shadow-2xl rounded-3xl p-10 w-[430px] text-center">

                <CheckCircle
                    size={80}
                    className="mx-auto text-green-600"
                />

                <h1 className="text-3xl font-bold text-green-700 mt-6">

                    ¡Llenado completado!

                </h1>

                <p className="text-gray-600 mt-4">

                    Tu botella fue llenada correctamente.

                </p>

                <p className="text-gray-600">

                    Gracias por utilizar el dispensador inteligente.

                </p>

                <p className="text-sm text-gray-500 mt-8">

                    Regresando al inicio...

                </p>

            </div>

        </div>

    );

}

export default Completed;