const contenedor =
    document.getElementById(
        "colecciones-container"
    );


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

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "coleccion-card";


            card.innerHTML = `

                <div class="coleccion-icon">
                    📚
                </div>

                <h3>
                    ${coleccion.nombre}
                </h3>

                <p>
                    ${
                        coleccion.descripcion
                        ||
                        "Sin descripción"
                    }
                </p>

                <a
                    class="btn-coleccion"
                    href="../figuritas/figuritas.html?coleccion=${coleccion.id}&modo=cliente"
                >
                    Ver figuritas
                </a>

            `;


            contenedor.appendChild(card);

        }
    );

}


mostrarColecciones();