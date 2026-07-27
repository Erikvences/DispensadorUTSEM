import {
    House,
    Users,
    Droplets,
    Bell,
    BarChart3
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

function BottomNavAdmin() {

    const navigate = useNavigate();
    const location = useLocation();

    const menus = [
        {
            nombre: "Inicio",
            ruta: "/admin/dashboard",
            icono: <House size={22}/>
        },
        {
            nombre: "Usuarios",
            ruta: "/admin/usuarios",
            icono: <Users size={22}/>
        },
        {
            nombre: "Disp.",
            ruta: "/admin/dispensador",
            icono: <Droplets size={22}/>
        },
        {
            nombre: "Alertas",
            ruta: "/admin/alertas",
            icono: <Bell size={22}/>
        },
        {
            nombre: "Reportes",
            ruta: "/admin/reportes",
            icono: <BarChart3 size={22}/>
        }
    ];

    return (

        <div className="
            fixed
            bottom-0
            left-0
            w-full
            bg-white
            border-t
            shadow-lg
            flex
            justify-around
            py-2
            z-30
        ">

            {

                menus.map((item) => {

                    const activo = location.pathname === item.ruta;

                    return (

                        <button
                            key={item.nombre}
                            onClick={() => navigate(item.ruta)}
                            className="
                                flex
                                flex-col
                                items-center
                                transition-all
                                duration-300
                            "
                        >

                            <div
                                className={`
                                    p-2
                                    rounded-full
                                    transition-all
                                    duration-300

                                    ${
                                        activo
                                        ? "bg-green-100"
                                        : ""
                                    }
                                `}
                            >

                                <div
                                    className={`
                                        ${
                                            activo
                                            ? "text-green-700"
                                            : "text-gray-500"
                                        }
                                    `}
                                >

                                    {item.icono}

                                </div>

                            </div>

                            <span
                                className={`
                                    text-xs

                                    ${
                                        activo
                                        ? "text-green-700 font-semibold"
                                        : "text-gray-500"
                                    }
                                `}
                            >

                                {item.nombre}

                            </span>

                        </button>

                    );

                })

            }

        </div>

    );

}

export default BottomNavAdmin;