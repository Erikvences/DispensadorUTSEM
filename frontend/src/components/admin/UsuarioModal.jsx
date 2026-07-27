import { useEffect, useState } from "react";
import { X } from "lucide-react";

const usuarioInicial = {
    clvUsuario: "",
    nombreusu: "",
    apepatusu: "",
    apematusu: "",
    matriculausu: "",
    contrasenausu: "",
    estadousu: "ACTIVO",
    clvRol: "ROL002"
};

function UsuarioModal({
    abierto,
    onClose,
    onGuardar,
    usuarioEditar
}) {

    const [usuario, setUsuario] = useState(usuarioInicial);

    useEffect(() => {

        if (usuarioEditar) {

            setUsuario({
                ...usuarioEditar,
                contrasenausu: ""
            });

        } else {

            setUsuario(usuarioInicial);

        }

    }, [usuarioEditar]);

    const cambiarValor = (e) => {

        const { name, value } = e.target;

        setUsuario({
            ...usuario,
            [name]: value
        });

    };

    const guardar = () => {

        if (
            !usuario.nombreusu ||
            !usuario.apepatusu ||
            !usuario.apematusu ||
            !usuario.matriculausu
        ) {

            alert("Completa todos los campos.");

            return;

        }

        if (!usuarioEditar && usuario.contrasenausu === "") {

            alert("La contraseña es obligatoria.");

            return;

        }

        onGuardar(usuario);

    };

    if (!abierto) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-3xl shadow-xl w-[95%] max-w-lg p-6">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold">

                        {usuarioEditar
                            ? "Editar Usuario"
                            : "Nuevo Usuario"}

                    </h2>

                    <button onClick={onClose}>

                        <X />

                    </button>

                </div>

                <div className="space-y-4">

                    <p className="text-gray-500 text-sm">
                        Nombre Usuario: </p>
                    <input
                        type="text"
                        name="nombreusu"
                        placeholder="Nombre"
                        value={usuario.nombreusu}
                        onChange={cambiarValor}
                        className="w-full border rounded-xl p-3"
                    />

                    <p className="text-gray-500 text-sm">
                        Apellido Paterno: </p>

                    <input
                        type="text"
                        name="apepatusu"
                        placeholder="Apellido paterno"
                        value={usuario.apepatusu}
                        onChange={cambiarValor}
                        className="w-full border rounded-xl p-3"
                    />

                    <p className="text-gray-500 text-sm">
                        Apellido Materno: </p>

                    <input
                        type="text"
                        name="apematusu"
                        placeholder="Apellido materno"
                        value={usuario.apematusu}
                        onChange={cambiarValor}
                        className="w-full border rounded-xl p-3"
                    />

                    <p className="text-gray-500 text-sm">
                        Matricula Usuario: </p>

                    <input
                        type="text"
                        name="matriculausu"
                        placeholder="Matrícula"
                        value={usuario.matriculausu}
                        onChange={cambiarValor}
                        className="w-full border rounded-xl p-3"
                    />

                    
                    {
                        !usuarioEditar && (

        <p className="text-gray-500 text-sm">
                        Contraseña: </p>

    )
}
            

                   {
    !usuarioEditar && (

        <input
            type="password"
            name="contrasenausu"
            placeholder="Contraseña"
            value={usuario.contrasenausu}
            onChange={cambiarValor}
            className="w-full border rounded-xl p-3"
        />

    )
}

<p className="text-gray-500 text-sm">
                        Rol Usuario: </p>
                    <select
                        name="clvRol"
                        value={usuario.clvRol}
                        onChange={cambiarValor}
                        className="w-full border rounded-xl p-3"
                    >

                        <option value="ROL001">
                            Administrador
                        </option>

                        <option value="ROL002">
                            Usuario
                        </option>

                    </select>

<p className="text-gray-500 text-sm">
                        Estado Usuario: </p>
                    <select
                        name="estadousu"
                        value={usuario.estadousu}
                        onChange={cambiarValor}
                        className="w-full border rounded-xl p-3"
                    >

                        <option value="ACTIVO">
                            Activo
                        </option>

                        <option value="INACTIVO">
                            Inactivo
                        </option>

                    </select>

                </div>

                <div className="flex justify-end gap-3 mt-8">

                    <button
                        onClick={onClose}
                        className="
                            px-5
                            py-2
                            rounded-xl
                            bg-gray-200
                        "
                    >

                        Cancelar

                    </button>

                    <button
                        onClick={guardar}
                        className="
                            px-5
                            py-2
                            rounded-xl
                            bg-green-600
                            text-white
                            hover:bg-green-700
                        "
                    >

                        Guardar

                    </button>

                </div>

            </div>

        </div>

    );

}

export default UsuarioModal;