const contenedor =
    document.getElementById(
        "seleccion-container"
    );


const seleccionVacia =
    document.getElementById(
        "seleccion-vacia"
    );


const resumen =
    document.getElementById(
        "resumen"
    );


const totalElemento =
    document.getElementById(
        "total"
    );


const cantidadTotalElemento =
    document.getElementById(
        "cantidad-total"
    );


const btnVaciar =
    document.getElementById(
        "btnVaciar"
    );


const btnConfirmar =
    document.getElementById(
        "btnConfirmar"
    );


/* ==============================
   MOSTRAR SELECCIÓN
============================== */

function mostrarSeleccion() {

    const seleccion =
        obtenerSeleccion();


    const figuritas =
        obtenerFiguritas();


    contenedor.innerHTML = "";


    let total = 0;

    let cantidadTotal = 0;


    if (
        seleccion.length === 0
    ) {

        contenedor.hidden = true;

        seleccionVacia.hidden = false;

        resumen.hidden = true;

        totalElemento.textContent =
            "S/ 0.00";

        cantidadTotalElemento.textContent =
            "0";

        return;

    }


    contenedor.hidden = false;

    seleccionVacia.hidden = true;

    resumen.hidden = false;


    seleccion.forEach(
        function(item) {

            const figurita =
                figuritas.find(
                    function(fig) {

                        return (
                            String(fig.id) ===
                            String(item.figuritaId)
                        );

                    }
                );


            if (!figurita) {

                return;

            }


            const stock =
                Number(
                    figurita.stock
                );


            const cantidad =
                Math.min(
                    Number(item.cantidad),
                    stock
                );


            const subtotal =
                Number(
                    figurita.precio
                ) * cantidad;


            total += subtotal;

            cantidadTotal += cantidad;


            const elemento =
                document.createElement(
                    "div"
                );


            elemento.className =
                "seleccion-item";


            elemento.innerHTML = `

                <div class="seleccion-numero">

                    #${escapeHTML(
                String(
                    figurita.numero ?? ""
                )
            )}

                </div>


                <div class="seleccion-nombre">

                    ${escapeHTML(
                String(
                    figurita.nombre ?? ""
                )
            )}

                </div>


                <div class="seleccion-precio">

                    S/
                    ${Number(
                figurita.precio
            ).toFixed(2)}

                </div>


                <div class="cantidad-control">

                    <button
                        type="button"
                        onclick="disminuirCantidad(
                            '${figurita.id}'
                        )"
                        ${cantidad <= 1
                ? "disabled"
                : ""}>

                        −

                    </button>


                    <span class="cantidad-valor">

                        ${cantidad}

                    </span>


                    <button
                        type="button"
                        onclick="aumentarCantidad(
                            '${figurita.id}'
                        )"
                        ${cantidad >= stock
                ? "disabled"
                : ""}>

                        +

                    </button>

                </div>


                <div class="seleccion-subtotal">

                    S/
                    ${subtotal.toFixed(2)}

                </div>


                <button
                    type="button"
                    class="btn-eliminar"
                    onclick="eliminarSeleccion(
                        '${figurita.id}'
                    )">

                    🗑️ Eliminar

                </button>

            `;


            contenedor.appendChild(
                elemento
            );

        }
    );


    cantidadTotalElemento.textContent =
        cantidadTotal;


    totalElemento.textContent =
        `S/ ${total.toFixed(2)}`;

}


/* ==============================
   AUMENTAR CANTIDAD
============================== */

function aumentarCantidad(
    figuritaId
) {

    const figuritas =
        obtenerFiguritas();


    const figurita =
        figuritas.find(
            function(fig) {

                return (
                    String(fig.id) ===
                    String(figuritaId)
                );

            }
        );


    if (!figurita) {

        return;

    }


    const seleccion =
        obtenerSeleccion();


    const item =
        seleccion.find(
            function(item) {

                return (
                    String(item.figuritaId) ===
                    String(figuritaId)
                );

            }
        );


    if (!item) {

        return;

    }


    const stock =
        Number(
            figurita.stock
        );


    if (
        Number(item.cantidad) >=
        stock
    ) {

        alert(
            "No puedes superar el stock disponible."
        );

        return;

    }


    item.cantidad++;


    guardarSeleccion(
        seleccion
    );


    mostrarSeleccion();

}


/* ==============================
   DISMINUIR CANTIDAD
============================== */

function disminuirCantidad(
    figuritaId
) {

    const seleccion =
        obtenerSeleccion();


    const item =
        seleccion.find(
            function(item) {

                return (
                    String(item.figuritaId) ===
                    String(figuritaId)
                );

            }
        );


    if (!item) {

        return;

    }


    if (
        Number(item.cantidad) <= 1
    ) {

        return;

    }


    item.cantidad--;


    guardarSeleccion(
        seleccion
    );


    mostrarSeleccion();

}


/* ==============================
   ELIMINAR
============================== */

function eliminarSeleccion(
    figuritaId
) {

    const figuritas =
        obtenerFiguritas();


    const figurita =
        figuritas.find(
            function(fig) {

                return (
                    String(fig.id) ===
                    String(figuritaId)
                );

            }
        );


    const nombre =
        figurita
            ? figurita.nombre
            : "esta figurita";


    const confirmar =
        confirm(
            `¿Eliminar "${nombre}" de la selección?`
        );


    if (!confirmar) {

        return;

    }


    const seleccion =
        obtenerSeleccion();


    const nuevaSeleccion =
        seleccion.filter(
            function(item) {

                return (
                    String(item.figuritaId) !==
                    String(figuritaId)
                );

            }
        );


    guardarSeleccion(
        nuevaSeleccion
    );


    mostrarSeleccion();

}


/* ==============================
   VACIAR SELECCIÓN
============================== */

function vaciarSeleccion() {

    const seleccion =
        obtenerSeleccion();


    if (
        seleccion.length === 0
    ) {

        return;

    }


    const confirmar =
        confirm(
            "¿Seguro que deseas vaciar toda la selección?"
        );


    if (!confirmar) {

        return;

    }


    guardarSeleccion(
        []
    );


    mostrarSeleccion();

}


btnVaciar.addEventListener(
    "click",
    vaciarSeleccion
);


/* ==============================
   CONFIRMAR PEDIDO
============================== */

function confirmarPedido() {

    const seleccion =
        obtenerSeleccion();


    if (
        seleccion.length === 0
    ) {

        alert(
            "No hay figuritas seleccionadas."
        );

        return;

    }


    const figuritas =
        obtenerFiguritas();


    /*
     * PRIMERA VALIDACIÓN:
     * comprobar que todas las figuritas
     * todavía existan.
     */

    for (
        const item of seleccion
        ) {

        const figurita =
            figuritas.find(
                function(fig) {

                    return (
                        String(fig.id) ===
                        String(item.figuritaId)
                    );

                }
            );


        if (!figurita) {

            alert(
                "Una de las figuritas seleccionadas ya no existe."
            );

            return;

        }

    }


    /*
     * SEGUNDA VALIDACIÓN:
     * comprobar nuevamente el stock.
     */

    for (
        const item of seleccion
        ) {

        const figurita =
            figuritas.find(
                function(fig) {

                    return (
                        String(fig.id) ===
                        String(item.figuritaId)
                    );

                }
            );


        const stock =
            Number(
                figurita.stock
            );


        const cantidad =
            Number(
                item.cantidad
            );


        if (
            cantidad <= 0
        ) {

            alert(
                `La cantidad de "${figurita.nombre}" no es válida.`
            );

            return;

        }


        if (
            cantidad > stock
        ) {

            alert(
                `No hay suficiente stock de "${figurita.nombre}".\n\n` +
                `Stock disponible: ${stock}\n` +
                `Cantidad seleccionada: ${cantidad}`
            );

            return;

        }

    }


    /*
     * CALCULAR TOTAL
     */

    let total = 0;

    let cantidadTotal = 0;


    seleccion.forEach(
        function(item) {

            const figurita =
                figuritas.find(
                    function(fig) {

                        return (
                            String(fig.id) ===
                            String(item.figuritaId)
                        );

                    }
                );


            const cantidad =
                Number(
                    item.cantidad
                );


            total +=
                Number(
                    figurita.precio
                ) * cantidad;


            cantidadTotal +=
                cantidad;

        }
    );


    /*
     * CONFIRMACIÓN DEL USUARIO
     */

    const confirmar =
        confirm(
            `¿Confirmar pedido?\n\n` +
            `Figuritas: ${cantidadTotal}\n` +
            `Total: S/ ${total.toFixed(2)}`
        );


    if (!confirmar) {

        return;

    }


    /*
     * DESCONTAR STOCK
     */

    seleccion.forEach(
        function(item) {

            const figurita =
                figuritas.find(
                    function(fig) {

                        return (
                            String(fig.id) ===
                            String(item.figuritaId)
                        );

                    }
                );


            figurita.stock =
                Number(
                    figurita.stock
                ) -
                Number(
                    item.cantidad
                );

        }
    );


    /*
     * GUARDAR STOCK ACTUALIZADO
     */

    guardarFiguritas(
        figuritas
    );


    /*
     * LIMPIAR SELECCIÓN
     */

    guardarSeleccion(
        []
    );


    /*
     * MOSTRAR RESULTADO
     */

    alert(
        `✅ PEDIDO CONFIRMADO\n\n` +
        `Figuritas: ${cantidadTotal}\n` +
        `Total: S/ ${total.toFixed(2)}\n\n` +
        `El stock fue actualizado correctamente.`
    );


    /*
     * ACTUALIZAR PÁGINA
     */

    mostrarSeleccion();

}


/* ==============================
   BOTÓN CONFIRMAR
============================== */

btnConfirmar.addEventListener(
    "click",
    confirmarPedido
);


/* ==============================
   ESCAPAR HTML
============================== */

function escapeHTML(
    texto
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        texto;


    return div.innerHTML;

}


/* ==============================
   INICIO
============================== */

mostrarSeleccion();