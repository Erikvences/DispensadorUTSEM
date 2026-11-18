import { useEffect, useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import {
    normalizarTexto,
    validarNombre,
    validarApellidoMaterno,
    validarMatricula,
    validarContrasena
} from "../../utils/validaciones";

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
    const [errores, setErrores] = useState({});
    const [mostrarContrasena, setMostrarContrasena] = useState(false);

    useEffect(() => {
        setUsuario(usuarioEditar
            ? { ...usuarioEditar, contrasenausu: "" }
            : usuarioInicial
        );
    }, [usuarioEditar]);

    const cambiarValor = (e) => {
        const { name, value } = e.target;
        setUsuario({
            ...usuario,
            [name]: value
        });
        setErrores((prev) => ({ ...prev, [name]: "" }));
    };

    function validarFormulario() {
        const siguienteErrores = {
            nombreusu: validarNombre(usuario.nombreusu),
            apepatusu: validarNombre(usuario.apepatusu),
            apematusu: validarApellidoMaterno(usuario.apematusu),
            matriculausu: validarMatricula(usuario.matriculausu),
            contrasenausu: ""
        };

        if (!usuarioEditar) {
            siguienteErrores.contrasenausu = validarContrasena(usuario.contrasenausu);
        }

        setErrores(siguienteErrores);
        return Object.values(siguienteErrores).every((error) => !error);
    }

    const guardar = () => {
        if (!validarFormulario()) {
            return;
        }

        onGuardar({
            ...usuario,
            nombreusu: normalizarTexto(usuario.nombreusu),
            apepatusu: normalizarTexto(usuario.apepatusu),
            apematusu: normalizarTexto(usuario.apematusu),
            matriculausu: normalizarTexto(usuario.matriculausu)
        });
    };

    if (!abierto) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-3xl shadow-xl w-[95%] max-w-lg p-6">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold">

                        {usuarioEditar
                            ? "Editar usuario"
                            : "Nuevo usuario"}

                    </h2>

                    <button onClick={onClose}>

                        <X />

                    </button>

                </div>

                <div className="space-y-4">

                    <div>
                        <p className="text-gray-500 text-sm">Nombre de usuario:</p>
                        <input
                            type="text"
                            name="nombreusu"
                            placeholder="Nombre"
                            value={usuario.nombreusu}
                            maxLength={50}
                            onChange={cambiarValor}
                            className={`w-full border rounded-xl p-3 mt-2 ${errores.nombreusu ? "border-red-500" : "border-gray-300"}`}
                        />
                        {errores.nombreusu ? <p className="text-red-600 text-sm mt-1">{errores.nombreusu}</p> : null}
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Apellido paterno:</p>
                        <input
                            type="text"
                            name="apepatusu"
                            placeholder="Apellido paterno"
                            value={usuario.apepatusu}
                            maxLength={50}
                            onChange={cambiarValor}
                            className={`w-full border rounded-xl p-3 mt-2 ${errores.apepatusu ? "border-red-500" : "border-gray-300"}`}
                        />
                        {errores.apepatusu ? <p className="text-red-600 text-sm mt-1">{errores.apepatusu}</p> : null}
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Apellido materno:</p>
                        <input
                            type="text"
                            name="apematusu"
                            placeholder="Apellido materno"
                            value={usuario.apematusu}
                            maxLength={50}
                            onChange={cambiarValor}
                            className={`w-full border rounded-xl p-3 mt-2 ${errores.apematusu ? "border-red-500" : "border-gray-300"}`}
                        />
                        {errores.apematusu ? <p className="text-red-600 text-sm mt-1">{errores.apematusu}</p> : <p className="text-gray-500 text-xs mt-1">Opcional</p>}
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Matrícula del usuario:</p>
                        <input
                            type="text"
                            inputMode="numeric"
                            name="matriculausu"
                            placeholder="Matrícula"
                            value={usuario.matriculausu}
                            maxLength={10}
                            onChange={(e) => cambiarValor({ target: { name: "matriculausu", value: e.target.value.replace(/\D/g, "") } })}
                            className={`w-full border rounded-xl p-3 mt-2 ${errores.matriculausu ? "border-red-500" : "border-gray-300"}`}
                        />
                        {errores.matriculausu ? <p className="text-red-600 text-sm mt-1">{errores.matriculausu}</p> : null}
                    </div>

                    {!usuarioEditar && (
                        <div>
                            <p className="text-gray-500 text-sm">Contraseña:</p>
                            <div className="relative mt-2">
                                <input
                                    type={mostrarContrasena ? "text" : "password"}
                                    name="contrasenausu"
                                    placeholder="Contraseña"
                                    value={usuario.contrasenausu}
                                    onChange={cambiarValor}
                                    className={`w-full border rounded-xl p-3 pr-12 ${errores.contrasenausu ? "border-red-500" : "border-gray-300"}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarContrasena(!mostrarContrasena)}
                                    className="absolute right-3 top-3 text-gray-600"
                                >
                                    {mostrarContrasena ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            {errores.contrasenausu ? <p className="text-red-600 text-sm mt-1">{errores.contrasenausu}</p> : null}
                        </div>
                    )}

<p className="text-gray-500 text-sm">
                        Rol del usuario: </p>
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
                        Estado del usuario: </p>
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
