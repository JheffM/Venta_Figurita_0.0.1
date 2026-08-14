/* ==============================
   ELEMENTOS
============================== */

const nombreColeccion =
    document.getElementById(
        "nombre-coleccion"
    );


const descripcionColeccion =
    document.getElementById(
        "descripcion-coleccion"
    );


const contenedor =
    document.getElementById(
        "figuritas-container"
    );


const formulario =
    document.getElementById(
        "form-figurita"
    );


/* ==============================
   URL
============================== */

const parametros =
    new URLSearchParams(
        window.location.search
    );


const coleccionId =
    parametros.get("coleccion");


const modo =
    parametros.get("modo")
    || "admin";


const modoCliente =
    modo === "cliente";


/* ==============================
   CARGAR COLECCIÓN
============================== */

function cargarColeccion() {

    const colecciones =
        obtenerColecciones();


    const coleccion =
        colecciones.find(
            function(item) {

                return (
                    item.id === coleccionId
                );

            }
        );


    if (!coleccion) {

        nombreColeccion.textContent =
            "Colección no encontrada";


        descripcionColeccion.textContent =
            "La colección no existe.";


        formulario.style.display =
            "none";


        contenedor.innerHTML = `
            <p>
                No se encontró la colección.
            </p>
        `;


        return;

    }


    nombreColeccion.textContent =
        `📚 ${coleccion.nombre}`;


    descripcionColeccion.textContent =
        coleccion.descripcion
        ||
        "Sin descripción";


    if (modoCliente) {

        document
            .getElementById(
                "administracion-figuritas"
            )
            .style.display =
            "none";


        const enlace =
            document.querySelector(
                ".back-link"
            );


        enlace.textContent =
            "← Volver a colecciones";


        enlace.href =
            "../colecciones/colecciones.html";


        document
            .getElementById(
                "titulo-lista"
            )
            .textContent =
            "Selecciona tus figuritas";

    }


    mostrarFiguritas();

}


/* ==============================
   MOSTRAR FIGURITAS
============================== */

function mostrarFiguritas() {

    const figuritas =
        obtenerFiguritas();


    const figuritasColeccion =
        figuritas.filter(
            function(figurita) {

                return (
                    figurita.coleccionId
                    ===
                    coleccionId
                );

            }
        );


    contenedor.innerHTML = "";


    if (
        figuritasColeccion.length
        ===
        0
    ) {

        contenedor.innerHTML = `
            <p class="empty-message">
                Todavía no hay figuritas
                en esta colección.
            </p>
        `;


        return;

    }


    figuritasColeccion.forEach(
        function(figurita) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "figurita-item";


            if (modoCliente) {

                item.innerHTML = `

                    <div class="figurita-numero">
                        #${figurita.numero}
                    </div>

                    <div class="figurita-nombre">
                        ${figurita.nombre}
                    </div>

                    <div class="figurita-precio">
                        S/
                        ${Number(
                            figurita.precio
                        ).toFixed(2)}
                    </div>

                    <div class="figurita-stock">
                        Stock:
                        ${figurita.stock}
                    </div>

                    <div class="figurita-actions">

                        <button
                            class="btn-primary"
                            onclick="agregarSeleccion('${figurita.id}')"
                            ${
                                figurita.stock <= 0
                                ? "disabled"
                                : ""
                            }
                        >
                            + Agregar
                        </button>

                    </div>

                `;

            } else {

                item.innerHTML = `

                    <div class="figurita-numero">
                        #${figurita.numero}
                    </div>

                    <div class="figurita-nombre">
                        ${figurita.nombre}
                    </div>

                    <div class="figurita-precio">
                        S/
                        ${Number(
                            figurita.precio
                        ).toFixed(2)}
                    </div>

                    <div class="figurita-stock">
                        Stock:
                        ${figurita.stock}
                    </div>

                    <div class="figurita-actions">

                        <button
                            class="btn-danger"
                            onclick="eliminarFigurita('${figurita.id}')"
                        >
                            Eliminar
                        </button>

                    </div>

                `;

            }


            contenedor.appendChild(
                item
            );

        }
    );

}


/* ==============================
   CREAR FIGURITA
============================== */

formulario.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const numero =
            document
                .getElementById(
                    "numero"
                )
                .value
                .trim();


        const nombre =
            document
                .getElementById(
                    "nombre"
                )
                .value
                .trim();


        const precio =
            Number(
                document
                    .getElementById(
                        "precio"
                    )
                    .value
            );


        const stock =
            Number(
                document
                    .getElementById(
                        "stock"
                    )
                    .value
            );


        if (numero === "") {

            alert(
                "Ingresa el número."
            );

            return;

        }


        if (nombre === "") {

            alert(
                "Ingresa el nombre."
            );

            return;

        }


        if (
            Number.isNaN(precio)
            ||
            precio < 0
        ) {

            alert(
                "Ingresa un precio válido."
            );

            return;

        }


        if (
            Number.isNaN(stock)
            ||
            stock < 0
        ) {

            alert(
                "Ingresa un stock válido."
            );

            return;

        }


        const figuritas =
            obtenerFiguritas();


        const existe =
            figuritas.some(
                function(figurita) {

                    return (
                        figurita.coleccionId
                        ===
                        coleccionId
                        &&
                        figurita.numero
                            .toLowerCase()
                        ===
                        numero.toLowerCase()
                    );

                }
            );


        if (existe) {

            alert(
                "Ya existe una figurita con ese número."
            );

            return;

        }


        figuritas.push({

            id: generarId(),

            numero: numero,

            nombre: nombre,

            precio: precio,

            stock: stock,

            coleccionId:
                coleccionId

        });


        guardarFiguritas(
            figuritas
        );


        formulario.reset();


        mostrarFiguritas();


        alert(
            "Figurita agregada correctamente."
        );

    }
);


/* ==============================
   ELIMINAR FIGURITA
============================== */

function eliminarFigurita(id) {

    const confirmar =
        confirm(
            "¿Seguro que quieres eliminar esta figurita?"
        );


    if (!confirmar) {

        return;

    }


    let figuritas =
        obtenerFiguritas();


    figuritas =
        figuritas.filter(
            function(figurita) {

                return (
                    figurita.id !== id
                );

            }
        );


    guardarFiguritas(
        figuritas
    );


    mostrarFiguritas();

}


/* ==============================
   AGREGAR A SELECCIÓN
============================== */

function agregarSeleccion(id) {

    const figuritas =
        obtenerFiguritas();


    const figurita =
        figuritas.find(
            function(item) {

                return (
                    item.id === id
                );

            }
        );


    if (!figurita) {

        alert(
            "No se encontró la figurita."
        );

        return;

    }


    if (figurita.stock <= 0) {

        alert(
            "Esta figurita no tiene stock."
        );

        return;

    }


    const seleccion =
        obtenerSeleccion();


    const existente =
        seleccion.find(
            function(item) {

                return (
                    item.figuritaId
                    ===
                    id
                );

            }
        );


    if (existente) {

        if (
            existente.cantidad
            >=
            figurita.stock
        ) {

            alert(
                "No puedes seleccionar más unidades que el stock disponible."
            );

            return;

        }


        existente.cantidad++;

    } else {

        seleccion.push({

            figuritaId:
                figurita.id,

            cantidad: 1

        });

    }


    guardarSeleccion(
        seleccion
    );


    alert(
        `${figurita.nombre} agregada a la selección.`
    );

}


/* ==============================
   INICIAR
============================== */

cargarColeccion();