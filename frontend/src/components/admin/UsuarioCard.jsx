import {
    Pencil,
    Trash2
} from "lucide-react";

function UsuarioCard({

    usuario,
    onEditar,
    onEliminar

}) {

    const nombreCompleto =

        `${usuario.nombreusu}
        ${usuario.apepatusu}
        ${usuario.apematusu}`;

    const rol =

        usuario.clvRol === "ROL001"

            ? "Administrador"

            : "Usuario";

    return (

        <div
            className="
                bg-white
                rounded-3xl
                shadow-md
                p-5
                mb-4
            "
        >

            <div className="flex justify-between">

                <div className="flex">

                    <div
                        className="
                            w-14
                            h-14
                            rounded-full
                            bg-green-100
                            text-green-700
                            font-bold
                            flex
                            items-center
                            justify-center
                            text-xl
                            mr-4
                        "
                    >

                        {usuario.nombreusu.charAt(0)}

                    </div>

                    <div>

                        <h3
                            className="
                                font-bold
                                text-lg
                            "
                        >

                            {nombreCompleto}

                        </h3>

                        <p
                            className="
                                text-gray-500
                            "
                        >

                            {usuario.matriculausu}

                        </p>

                        <span
                            className="
                                text-sm
                                text-green-700
                                font-semibold
                            "
                        >

                            {rol}

                        </span>

                        <br/>

                        <span
                            className={`
                                text-sm
                                font-semibold

                                ${
                                    usuario.estadousu==="ACTIVO"

                                    ? "text-green-600"

                                    : "text-red-600"
                                }
                            `}
                        >

                            ● {usuario.estadousu}

                        </span>

                    </div>

                </div>

                <div className="flex gap-2">

                    <button

                        onClick={()=>onEditar(usuario)}

                        className="
                            p-2
                            rounded-xl
                            hover:bg-yellow-100
                        "

                    >

                        <Pencil/>

                    </button>

                    <button

                        onClick={()=>onEliminar(usuario)}

                        className="
                            p-2
                            rounded-xl
                            hover:bg-red-100
                            text-red-600
                        "

                    >

                        <Trash2/>

                    </button>

                </div>

            </div>

        </div>

    );

}

export default UsuarioCard;