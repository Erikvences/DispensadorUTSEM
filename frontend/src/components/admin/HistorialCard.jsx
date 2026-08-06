import {
    Calendar,
    Clock,
    Droplets,
    GraduationCap,
    ChevronRight,
    CircleCheck
} from "lucide-react";

function HistorialCard({ registro, onClick }) {

    return (

        <div
            onClick={() => onClick(registro)}
            className="
                bg-white
                rounded-3xl
                shadow-md
                p-5
                mb-4
                cursor-pointer
                active:scale-95
                transition
            "
        >

            <div className="flex justify-between items-start">

                <div>

                    <h2 className="text-xl font-bold text-gray-800">

                        {registro.nombreUsuario}

                    </h2>

                    <div className="flex items-center mt-2 text-gray-500">

                        <GraduationCap
                            size={18}
                            className="mr-2"
                        />

                        {registro.matriculaUsuario}

                    </div>

                </div>

                <ChevronRight className="text-gray-400"/>

            </div>

            <div className="grid grid-cols-2 gap-4 mt-5">

                <div className="flex items-center">

                    <Droplets
                        size={18}
                        className="text-cyan-600 mr-2"
                    />

                    <span>

                        {registro.litrosSolicitados} L

                    </span>

                </div>

                <div className="flex items-center">

                    <CircleCheck
                        size={18}
                        className="text-green-600 mr-2"
                    />

                    <span>

                        {registro.estado}

                    </span>

                </div>

                <div className="flex items-center">

                    <Calendar
                        size={18}
                        className="text-blue-600 mr-2"
                    />

                    <span>

                        {registro.fecha}

                    </span>

                </div>

                <div className="flex items-center">

                    <Clock
                        size={18}
                        className="text-orange-500 mr-2"
                    />

                    <span>

                        {registro.hora}

                    </span>

                </div>

            </div>

        </div>

    );

}

export default HistorialCard;