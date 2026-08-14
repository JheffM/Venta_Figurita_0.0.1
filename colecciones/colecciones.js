/* ========================================
   ELEMENTOS
======================================== */

const listaColecciones =
    document.getElementById("listaColecciones");

const sinColecciones =
    document.getElementById("sinColecciones");

const contadorColecciones =
    document.getElementById("contadorColecciones");

const formContainer =
    document.getElementById("formContainer");

const coleccionForm =
    document.getElementById("coleccionForm");

const coleccionId =
    document.getElementById("coleccionId");

const nombreColeccion =
    document.getElementById("nombreColeccion");

const formTitulo =
    document.getElementById("formTitulo");

const btnNuevaColeccion =
    document.getElementById("btnNuevaColeccion");

const btnCrearPrimera =
    document.getElementById("btnCrearPrimera");

const btnCerrarFormulario =
    document.getElementById("btnCerrarFormulario");

const btnCancelar =
    document.getElementById("btnCancelar");


/* ========================================
   INICIALIZAR
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    mostrarColecciones();

});


/* ========================================
   MOSTRAR FORMULARIO
======================================== */

function mostrarFormularioNuevo() {

    coleccionForm.reset();

    coleccionId.value = "";

    formTitulo.textContent =
        "Nueva colección";

    formContainer.hidden = false;

    nombreColeccion.focus();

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

    coleccionForm.reset();

    coleccionId.value = "";

}


/* ========================================
   GUARDAR COLECCIÓN
======================================== */

coleccionForm.addEventListener(
    "submit",
    function (evento) {

        evento.preventDefault();

        const nombre =
            nombreColeccion.value.trim();

        if (!nombre) {

            alert(
                "Ingresa el nombre de la colección."
            );

            nombreColeccion.focus();

            return;
        }


        let colecciones =
            obtenerColecciones();


        /* ====================================
           EDITAR
        ==================================== */

        if (coleccionId.value) {

            const id =
                coleccionId.value;

            const indice =
                colecciones.findIndex(
                    coleccion =>
                        coleccion.id === id
                );


            if (indice === -1) {

                alert(
                    "No se encontró la colección."
                );

                return;
            }


            const duplicada =
                colecciones.some(
                    coleccion =>
                        coleccion.id !== id &&
                        coleccion.nombre
                            .toLowerCase() ===
                        nombre.toLowerCase()
                );


            if (duplicada) {

                alert(
                    "Ya existe una colección con ese nombre."
                );

                return;
            }


            colecciones[indice].nombre =
                nombre;

            guardarColecciones(
                colecciones
            );


            cerrarFormulario();

            mostrarColecciones();

            alert(
                "Colección actualizada correctamente."
            );

            return;
        }


        /* ====================================
           CREAR
        ==================================== */

        const existe =
            colecciones.some(
                coleccion =>
                    coleccion.nombre
                        .toLowerCase() ===
                    nombre.toLowerCase()
            );


        if (existe) {

            alert(
                "Ya existe una colección con ese nombre."
            );

            return;
        }


        const nuevaColeccion = {

            id: generarId(),

            nombre: nombre

        };


        colecciones.push(
            nuevaColeccion
        );


        guardarColecciones(
            colecciones
        );


        cerrarFormulario();

        mostrarColecciones();


        alert(
            "Colección creada correctamente."
        );

    }
);


/* ========================================
   MOSTRAR COLECCIONES
======================================== */

function mostrarColecciones() {

    const colecciones =
        obtenerColecciones();

    listaColecciones.innerHTML = "";


    contadorColecciones.textContent =
        colecciones.length === 1
            ? "1 colección"
            : `${colecciones.length} colecciones`;


    if (colecciones.length === 0) {

        sinColecciones.hidden = false;

        return;
    }


    sinColecciones.hidden = true;


    colecciones.forEach(
        coleccion => {

            const card =
                document.createElement("article");

            card.className =
                "coleccion-card";


            card.innerHTML = `

                <div class="coleccion-icon">
                    📚
                </div>

                <h3>
                    ${coleccion.nombre}
                </h3>

                <p class="coleccion-info">
                    Colección de figuritas
                </p>

                <div class="coleccion-actions">

                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick="entrarColeccion('${coleccion.id}')">

                        Entrar

                    </button>

                    <button
                        type="button"
                        class="btn btn-edit"
                        onclick="editarColeccion('${coleccion.id}')">

                        ✏️ Editar

                    </button>

                    <button
                        type="button"
                        class="btn btn-danger"
                        onclick="eliminarColeccion('${coleccion.id}')">

                        🗑️ Eliminar

                    </button>

                </div>

            `;


            listaColecciones.appendChild(
                card
            );

        }
    );

}


/* ========================================
   EDITAR
======================================== */

function editarColeccion(id) {

    const colecciones =
        obtenerColecciones();

    const coleccion =
        colecciones.find(
            item => item.id === id
        );


    if (!coleccion) {

        alert(
            "No se encontró la colección."
        );

        return;
    }


    coleccionId.value =
        coleccion.id;

    nombreColeccion.value =
        coleccion.nombre;

    formTitulo.textContent =
        "Editar colección";

    formContainer.hidden = false;

    nombreColeccion.focus();


    formContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* ========================================
   ELIMINAR
======================================== */

function eliminarColeccion(id) {

    const colecciones =
        obtenerColecciones();

    const coleccion =
        colecciones.find(
            item => item.id === id
        );


    if (!coleccion) {

        alert(
            "No se encontró la colección."
        );

        return;
    }


    const confirmar =
        confirm(
            `¿Seguro que deseas eliminar la colección "${coleccion.nombre}"?`
        );


    if (!confirmar) {
        return;
    }


    const nuevasColecciones =
        colecciones.filter(
            item => item.id !== id
        );


    guardarColecciones(
        nuevasColecciones
    );


    mostrarColecciones();

}


/* ========================================
   ENTRAR A COLECCIÓN
======================================== */

function entrarColeccion(id) {

    window.location.href =
        `../figuritas/figuritas.html?coleccion=${encodeURIComponent(id)}`;

}


/* ========================================
   EVENTOS BOTONES
======================================== */

btnNuevaColeccion.addEventListener(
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