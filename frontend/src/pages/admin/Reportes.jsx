import { useState, useEffect } from "react";

import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import ReportCard from "../../components/admin/ReportCard";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";
import reporteService from "../../services/reporteService";
import ReportChart from "../../components/admin/ReportChart";

import {
    Droplets,
    Activity,
    Users,
    Clock3
} from "lucide-react";

function Reportes() {

    

    const [periodo, setPeriodo] = useState("HOY");
    const [menuOpen, setMenuOpen] = useState(false);

    const [reporte, setReporte] = useState({

        litros: 0,
        llenados: 0,
        usuarios: 0,
        tiempoPromedio: 0

    });

    useEffect(() => {

    cargarReporte();

}, [periodo]);

    async function cargarReporte() {

    try {

        const response = await reporteService.obtenerReporte(periodo);

        setReporte(response.data);

    } catch (error) {

        console.error(error);

    }

}

    return (

        <div className="min-h-screen bg-slate-50 pb-24">

            <SideMenuAdmin
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
            />

            <div className="p-5">

                <h1 className="text-3xl font-bold">

                    Reportes

                </h1>

                <p className="text-gray-500 mt-2">

                    Estadísticas del dispensador

                </p>

                {/* Botones */}

                <div className="flex gap-2 mt-6 overflow-x-auto">

                    {

                        ["HOY","SEMANA","MES","AÑO"].map((item)=>(

                            <button

                                key={item}

                                onClick={()=>setPeriodo(item)}

                                className={`

                                    px-5

                                    py-2

                                    rounded-full

                                    whitespace-nowrap

                                    transition

                                    ${periodo===item

                                        ? "bg-green-700 text-white"

                                        : "bg-white border"}

                                `}

                            >

                                {item}

                            </button>

                        ))

                    }

                </div>

                {/* Tarjetas */}

                <div className="grid grid-cols-2 gap-4 mt-7">

                    <ReportCard

                        titulo="Litros"

                        valor={`${reporte.litros} L`}

                        icon={<Droplets className="text-cyan-600"/>}

                        color="bg-cyan-100"

                    />

                    <ReportCard

                        titulo="Llenados"

                        valor={reporte.llenados}

                        icon={<Activity className="text-green-700"/>}

                        color="bg-green-100"

                    />

                    <ReportCard

                        titulo="Usuarios"

                        valor={reporte.usuarios}

                        icon={<Users className="text-violet-600"/>}

                        color="bg-violet-100"

                    />

                    <ReportCard

                        titulo="Tiempo promedio"

                        valor={`${reporte.tiempoPromedio.toFixed(1)} s`}

                        icon={<Clock3 className="text-orange-600"/>}

                        color="bg-orange-100"

                    />

                </div>

                {/* Aquí irá la gráfica */}

                <div className="mt-8 bg-white rounded-3xl shadow-md p-6">

                    <h2 className="font-bold text-lg">

                        Consumo

                    </h2>

                    <ReportChart

    labels={reporte.labels}

    datos={reporte.datos}

    periodo={periodo}

/>

                </div>

            </div>

            <BottomNavAdmin onMenuClick={() => setMenuOpen(true)} />

        </div>

    );

}

export default Reportes;