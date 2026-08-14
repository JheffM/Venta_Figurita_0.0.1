const contenedor =
    document.getElementById(
        "seleccion-container"
    );

const totalElemento =
    document.getElementById(
        "total"
    );


function mostrarSeleccion() {

    const seleccion =
        obtenerSeleccion();


    const figuritas =
        obtenerFiguritas();


    contenedor.innerHTML = "";


    let total = 0;


    if (seleccion.length === 0) {

        contenedor.innerHTML = `
            <p>
                No hay figuritas seleccionadas.
            </p>
        `;

        totalElemento.textContent =
            "S/ 0.00";

        return;

    }


    seleccion.forEach(
        function(item) {

            const figurita =
                figuritas.find(
                    function(fig) {

                        return (
                            fig.id
                            ===
                            item.figuritaId
                        );

                    }
                );


            if (!figurita) {

                return;

            }


            const subtotal =
                figurita.precio
                *
                item.cantidad;


            total += subtotal;


            const elemento =
                document.createElement(
                    "div"
                );


            elemento.className =
                "seleccion-item";


            elemento.innerHTML = `

                <div class="seleccion-numero">
                    #${figurita.numero}
                </div>

                <div class="seleccion-nombre">
                    ${figurita.nombre}
                </div>

                <div class="seleccion-precio">
                    S/
                    ${Number(
                        figurita.precio
                    ).toFixed(2)}
                </div>

                <div class="seleccion-cantidad">
                    x${item.cantidad}
                </div>

                <div class="seleccion-subtotal">
                    S/
                    ${subtotal.toFixed(2)}
                </div>

            `;


            contenedor.appendChild(
                elemento
            );

        }
    );


    totalElemento.textContent =
        `S/ ${total.toFixed(2)}`;

}


mostrarSeleccion();