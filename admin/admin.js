const formulario =
    document.getElementById(
        "form-coleccion"
    );

const contenedor =
    document.getElementById(
        "admin-colecciones"
    );


/* ==============================
   MOSTRAR
============================== */

function mostrarColecciones() {

    const colecciones =
        obtenerColecciones();


    contenedor.innerHTML = "";


    if (colecciones.length === 0) {

        contenedor.innerHTML = `
            <p class="empty-message">
                Todavía no hay colecciones.
            </p>
        `;

        return;

    }


    colecciones.forEach(
        function(coleccion) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "admin-item";


            item.innerHTML = `

                <div class="admin-item-info">

                    <h4>
                        📚 ${coleccion.nombre}
                    </h4>

                    <p>
                        ${
                            coleccion.descripcion
                            ||
                            "Sin descripción"
                        }
                    </p>

                </div>


                <div class="admin-actions">

                    <a
                        class="btn-secondary"
                        href="../figuritas/figuritas.html?coleccion=${coleccion.id}"
                    >
                        Ver figuritas
                    </a>

                    <button
                        class="btn-danger"
                        onclick="eliminarColeccion('${coleccion.id}')"
                    >
                        Eliminar
                    </button>

                </div>

            `;


            contenedor.appendChild(item);

        }
    );

}


/* ==============================
   CREAR
============================== */

formulario.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const nombre =
            document
                .getElementById(
                    "nombre-coleccion"
                )
                .value
                .trim();


        const descripcion =
            document
                .getElementById(
                    "descripcion-coleccion"
                )
                .value
                .trim();


        if (nombre === "") {

            alert(
                "Ingresa el nombre de la colección."
            );

            return;

        }


        const colecciones =
            obtenerColecciones();


        const existe =
            colecciones.some(
                function(coleccion) {

                    return (
                        coleccion.nombre
                            .toLowerCase()
                        ===
                        nombre.toLowerCase()
                    );

                }
            );


        if (existe) {

            alert(
                "Ya existe una colección con ese nombre."
            );

            return;

        }


        colecciones.push({

            id: generarId(),

            nombre: nombre,

            descripcion: descripcion

        });


        guardarColecciones(
            colecciones
        );


        formulario.reset();


        mostrarColecciones();


        alert(
            "Colección creada correctamente."
        );

    }
);


/* ==============================
   ELIMINAR
============================== */

function eliminarColeccion(id) {

    const confirmar =
        confirm(
            "¿Seguro que quieres eliminar esta colección?"
        );


    if (!confirmar) {

        return;

    }


    let colecciones =
        obtenerColecciones();


    colecciones =
        colecciones.filter(
            function(coleccion) {

                return (
                    coleccion.id !== id
                );

            }
        );


    guardarColecciones(
        colecciones
    );


    mostrarColecciones();

}


mostrarColecciones();