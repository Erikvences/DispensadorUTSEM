import HeaderAdmin from "../../components/admin/HeaderAdmin";
import InfoCard from "../../components/admin/InfoCard";
import WaterChart from "../../components/admin/WaterChart";
import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import { useState } from "react";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";

import {
    Droplets,
    Activity,
    Users,
    Bell
} from "lucide-react";

function DashboardAdmin() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (

        <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-100">

            <HeaderAdmin
    onMenuClick={() => setMenuOpen(true)}
/>

<SideMenuAdmin
    open={menuOpen}
    onClose={() => setMenuOpen(false)}
/>

            <div className="px-5 py-6">

                <div className="grid grid-cols-2 gap-4">

                    <InfoCard
    icon={<Droplets size={28} className="text-blue-600"/>}
    titulo="Tanque"
    valor="16 L / 20 L"
    color="bg-blue-100"
/>

                    <InfoCard
    icon={<Activity size={28} className="text-green-600"/>}
    titulo="Estado"
    valor="Disponible"
    color="bg-green-100"
/>

                    <InfoCard
    icon={<Users size={28} className="text-violet-600"/>}
    titulo="Usuarios"
    valor="35"
    color="bg-violet-100"
/>

                    <InfoCard
    icon={<Bell size={28} className="text-red-600"/>}
    titulo="Alertas"
    valor="2"
    color="bg-red-100"
/>

<div className="mt-5">

    <InfoCard
        icon={<Droplets size={28} className="text-cyan-600"/>}
        titulo="Consumo de hoy"
        valor="48 L"
        color="bg-cyan-100"
    />

</div>

                </div>

                <div className="mt-6">

                    <WaterChart/>

                </div>

                <div className="mt-6 bg-white rounded-3xl shadow-md p-5">

    <h2 className="text-lg font-bold text-gray-800 mb-4">

        Última actividad

    </h2>

    <div className="space-y-4">

        <div className="flex items-center">

            <div className="w-3 h-3 rounded-full bg-green-500 mr-3"/>

            <div>

                <p className="font-medium">

                    Usuario USR005 realizó una recarga

                </p>

                <span className="text-sm text-gray-500">

                    Hace 8 minutos

                </span>

            </div>

        </div>

        <div className="flex items-center">

            <div className="w-3 h-3 rounded-full bg-blue-500 mr-3"/>

            <div>

                <p className="font-medium">

                    Tanque actualizado

                </p>

                <span className="text-sm text-gray-500">

                    Hace 20 minutos

                </span>

            </div>

        </div>

    </div>

</div>
<div className="pb-24"></div>
            </div>

            <BottomNavAdmin/>

        </div>

    );

}

export default DashboardAdmin;