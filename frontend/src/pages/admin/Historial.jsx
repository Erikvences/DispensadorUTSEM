import { useEffect, useState } from "react";
import historialService from "../../services/historialService";
import BottomNavAdmin from "../../components/admin/BottomNavAdmin";
import HistorialCard from "../../components/admin/HistorialCard";
import SearchBar from "../../components/admin/SearchBar";
import HistorialModal from "../../components/admin/HistorialDetalleModal";
import SideMenuAdmin from "../../components/admin/SideMenuAdmin";

function Historial() {

    const [registroSeleccionado, setRegistroSeleccionado] = useState(null);
    const [historial, setHistorial] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {

        cargarHistorial();

    }, []);

    async function cargarHistorial() {

        try {

            const response = await historialService.listar();

            console.log(response.data);

            setHistorial(response.data);

        } catch (error) {

            console.error(error);

        }

    }

    const historialFiltrado = historial.filter((registro) => {

    const texto = (

        registro.nombreUsuario +

        " " +

        registro.matriculaUsuario +

        " " +

        registro.tokenQR +

        " " +

        registro.fechaRegistro + 

        " " +

        registro.estado



    ).toLowerCase();

    return texto.includes(busqueda.toLowerCase());

});

    return (

    <div className="min-h-screen bg-slate-50 pb-24">

        <SideMenuAdmin
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
        />

        <div className="p-5">

            <h1 className="text-3xl font-bold">

                Historial de consumos

            </h1>

            <SearchBar

    value={busqueda}

    onChange={setBusqueda}

/>

            <p className="text-gray-500 mb-6">

                Registros encontrados: {historial.length}

            </p>

            {

                historialFiltrado.map((registro) => (

                    <HistorialCard

    key={registro.clvRegistro}

    registro={registro}

    onClick={setRegistroSeleccionado}

/>

                ))

            }

        </div>
<HistorialModal

    abierto={registroSeleccionado != null}

    registro={registroSeleccionado}

    onClose={() => setRegistroSeleccionado(null)}

/>
        <BottomNavAdmin onMenuClick={() => setMenuOpen(true)} />

    </div>

);

}

export default Historial;