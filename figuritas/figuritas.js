/* ========================================
   OBTENER COLECCIÓN
======================================== */

const parametros =
    new URLSearchParams(window.location.search);

const coleccionId =
    parametros.get("coleccion");


/* ========================================
   ELEMENTOS
======================================== */

const nombreColeccion =
    document.getElementById("nombreColeccion");

const descripcionColeccion =
    document.getElementById("descripcionColeccion");

const listaFiguritas =
    document.getElementById("listaFiguritas");

const sinFiguritas =
    document.getElementById("sinFiguritas");

const contadorFiguritas =
    document.getElementById("contadorFiguritas");

const formContainer =
    document.getElementById("formContainer");

const figuritaForm =
    document.getElementById("figuritaForm");

const figuritaId =
    document.getElementById("figuritaId");

const numero =
    document.getElementById("numero");

const nombre =
    document.getElementById("nombre");

const precio =
    document.getElementById("precio");

const stock =
    document.getElementById("stock");

const formTitulo =
    document.getElementById("formTitulo");

const btnNuevaFigurita =
    document.getElementById("btnNuevaFigurita");

const btnCrearPrimera =
    document.getElementById("btnCrearPrimera");

const btnCerrarFormulario =
    document.getElementById("btnCerrarFormulario");

const btnCancelar =
    document.getElementById("btnCancelar");


/* ========================================
   VALIDAR COLECCIÓN
======================================== */

if (!coleccionId) {

    alert(
        "No se especificó una colección."
    );

    window.location.href =
        "../colecciones/colecciones.html";
}


/* ========================================
   INICIALIZAR
======================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        cargarColeccion();

        mostrarFiguritas();

    }
);


/* ========================================
   CARGAR COLECCIÓN
======================================== */

function cargarColeccion() {

    const colecciones =
        obtenerColecciones();

    const coleccion =
        colecciones.find(
            item => item.id === coleccionId
        );


    if (!coleccion) {

        alert(
            "La colección no existe."
        );

        window.location.href =
            "../colecciones/colecciones.html";

        return;
    }


    nombreColeccion.textContent =
        coleccion.nombre;

    descripcionColeccion.textContent =
        "Administra las figuritas de esta colección.";

}


/* ========================================
   MOSTRAR FORMULARIO NUEVO
======================================== */

function mostrarFormularioNuevo() {

    figuritaForm.reset();

    figuritaId.value = "";

    formTitulo.textContent =
        "Nueva figurita";

    formContainer.hidden = false;

    numero.focus();

    formContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* ========================================
   CERRAR FORMULARIO
======================================== */

function cerrarFormulario() {

    formContainer.hidden = true;

    figuritaForm.reset();

    figuritaId.value = "";

}


/* ========================================
   GUARDAR FIGURITA
======================================== */

figuritaForm.addEventListener(
    "submit",
    function (evento) {

        evento.preventDefault();


        const numeroValor =
            numero.value.trim();

        const nombreValor =
            nombre.value.trim();

        const precioValor =
            Number(precio.value);

        const stockValor =
            Number(stock.value);


        /* ================================
           VALIDACIONES
        ================================= */

        if (!numeroValor) {

            alert(
                "Ingresa el número de la figurita."
            );

            numero.focus();

            return;
        }


        if (!nombreValor) {

            alert(
                "Ingresa el nombre de la figurita."
            );

            nombre.focus();

            return;
        }


        if (
            Number.isNaN(precioValor) ||
            precioValor < 0
        ) {

            alert(
                "Ingresa un precio válido."
            );

            precio.focus();

            return;
        }


        if (
            Number.isNaN(stockValor) ||
            stockValor < 0 ||
            !Number.isInteger(stockValor)
        ) {

            alert(
                "El stock debe ser un número entero mayor o igual a 0."
            );

            stock.focus();

            return;
        }


        let figuritas =
            obtenerFiguritas();


        /* ====================================
           EDITAR
        ==================================== */

        if (figuritaId.value) {

            const id =
                figuritaId.value;

            const indice =
                figuritas.findIndex(
                    figurita =>
                        figurita.id === id
                );


            if (indice === -1) {

                alert(
                    "No se encontró la figurita."
                );

                return;
            }


            const duplicada =
                figuritas.some(
                    figurita =>
                        figurita.id !== id &&
                        figurita.coleccionId === coleccionId &&
                        figurita.numero
                            .toLowerCase() ===
                        numeroValor.toLowerCase()
                );


            if (duplicada) {

                alert(
                    "Ya existe una figurita con ese número en esta colección."
                );

                numero.focus();

                return;
            }


            figuritas[indice] = {

                ...figuritas[indice],

                numero: numeroValor,

                nombre: nombreValor,

                precio: precioValor,

                stock: stockValor

            };


            guardarFiguritas(
                figuritas
            );


            cerrarFormulario();

            mostrarFiguritas();

            alert(
                "Figurita actualizada correctamente."
            );

            return;
        }


        /* ====================================
           CREAR
        ==================================== */

        const existe =
            figuritas.some(
                figurita =>
                    figurita.coleccionId === coleccionId &&
                    figurita.numero
                        .toLowerCase() ===
                    numeroValor.toLowerCase()
            );


        if (existe) {

            alert(
                "Ya existe una figurita con ese número en esta colección."
            );

            numero.focus();

            return;
        }


        const nuevaFigurita = {

            id: generarId(),

            coleccionId: coleccionId,

            numero: numeroValor,

            nombre: nombreValor,

            precio: precioValor,

            stock: stockValor

        };


        figuritas.push(
            nuevaFigurita
        );


        guardarFiguritas(
            figuritas
        );


        cerrarFormulario();

        mostrarFiguritas();


        alert(
            "Figurita creada correctamente."
        );

    }
);


/* ========================================
   MOSTRAR FIGURITAS
======================================== */

function mostrarFiguritas() {

    const figuritas =
        obtenerFiguritas();


    const figuritasColeccion =
        figuritas.filter(
            figurita =>
                figurita.coleccionId ===
                coleccionId
        );


    listaFiguritas.innerHTML = "";


    contadorFiguritas.textContent =
        figuritasColeccion.length === 1
            ? "1 figurita"
            : `${figuritasColeccion.length} figuritas`;


    if (figuritasColeccion.length === 0) {

        sinFiguritas.hidden = false;

        return;
    }


    sinFiguritas.hidden = true;


    figuritasColeccion.forEach(
        figurita => {

            const card =
                document.createElement("article");

            card.className =
                "figurita-card";


            let stockClase =
                "stock-ok";

            let stockTexto =
                `Stock: ${figurita.stock}`;


            if (figurita.stock === 0) {

                stockClase =
                    "stock-empty";

                stockTexto =
                    "Agotado";

            } else if (
                figurita.stock <= 3
            ) {

                stockClase =
                    "stock-low";

            }


            const precioFormateado =
                Number(figurita.precio)
                    .toFixed(2);


            card.innerHTML = `

                <div class="figurita-top">

                    <span class="figurita-number">
                        #${escapeHTML(figurita.numero)}
                    </span>

                    <span class="stock-badge ${stockClase}">
                        ${stockTexto}
                    </span>

                </div>


                <h3>
                    ${escapeHTML(figurita.nombre)}
                </h3>


                <div class="figurita-details">

                    <div class="detail">

                        <span class="detail-label">
                            Precio
                        </span>

                        <span class="detail-value">
                            S/ ${precioFormateado}
                        </span>

                    </div>


                    <div class="detail">

                        <span class="detail-label">
                            Stock
                        </span>

                        <span class="detail-value">
                            ${figurita.stock}
                        </span>

                    </div>

                </div>


                <div class="figurita-actions">

                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick="agregarSeleccion('${figurita.id}')"
                        ${figurita.stock <= 0 ? "disabled" : ""}>
                
                        🛒 Agregar
                
                    </button>
                
                
                    <button
                        type="button"
                        class="btn btn-edit"
                        onclick="editarFigurita('${figurita.id}')">
                
                        ✏️ Editar
                
                    </button>
                
                
                    <button
                        type="button"
                        class="btn btn-danger"
                        onclick="eliminarFigurita('${figurita.id}')">
                
                        🗑️ Eliminar
                
                    </button>

                </div>

            `;


            listaFiguritas.appendChild(
                card
            );

        }
    );

}


/* ========================================
   EDITAR
======================================== */

function editarFigurita(id) {

    const figuritas =
        obtenerFiguritas();

    const figurita =
        figuritas.find(
            item => item.id === id
        );


    if (!figurita) {

        alert(
            "No se encontró la figurita."
        );

        return;
    }


    figuritaId.value =
        figurita.id;

    numero.value =
        figurita.numero;

    nombre.value =
        figurita.nombre;

    precio.value =
        figurita.precio;

    stock.value =
        figurita.stock;


    formTitulo.textContent =
        "Editar figurita";

    formContainer.hidden = false;

    numero.focus();


    formContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* ========================================
   ELIMINAR
======================================== */

function eliminarFigurita(id) {

    const figuritas =
        obtenerFiguritas();

    const figurita =
        figuritas.find(
            item => item.id === id
        );


    if (!figurita) {

        alert(
            "No se encontró la figurita."
        );

        return;
    }


    const confirmar =
        confirm(
            `¿Seguro que deseas eliminar "${figurita.nombre}"?`
        );


    if (!confirmar) {
        return;
    }


    const nuevasFiguritas =
        figuritas.filter(
            item => item.id !== id
        );


    guardarFiguritas(
        nuevasFiguritas
    );


    mostrarFiguritas();

}


/* ========================================
   AGREGAR A SELECCIÓN
======================================== */

function agregarSeleccion(id) {

    const figuritas =
        obtenerFiguritas();

    const figurita =
        figuritas.find(
            item => item.id === id
        );


    if (!figurita) {

        alert(
            "No se encontró la figurita."
        );

        return;
    }


    if (figurita.stock <= 0) {

        alert(
            "Esta figurita está agotada."
        );

        return;
    }


    let seleccion =
        obtenerSeleccion();


    const existente =
        seleccion.find(
            item => item.figuritaId === id
        );


    if (existente) {

        if (
            existente.cantidad >=
            figurita.stock
        ) {

            alert(
                "Ya seleccionaste todo el stock disponible de esta figurita."
            );

            return;
        }


        existente.cantidad++;

    } else {

        seleccion.push({

            figuritaId: figurita.id,

            cantidad: 1

        });

    }


    guardarSeleccion(
        seleccion
    );


    alert(
        `"${figurita.nombre}" fue agregada a la selección.`
    );

}



/* ========================================
   ESCAPAR HTML
======================================== */

function escapeHTML(texto) {

    const div =
        document.createElement("div");

    div.textContent =
        texto;

    return div.innerHTML;

}


/* ========================================
   EVENTOS
======================================== */

btnNuevaFigurita.addEventListener(
    "click",
    mostrarFormularioNuevo
);

btnCrearPrimera.addEventListener(
    "click",
    mostrarFormularioNuevo
);

btnCerrarFormulario.addEventListener(
    "click",
    cerrarFormulario
);

btnCancelar.addEventListener(
    "click",
    cerrarFormulario
);