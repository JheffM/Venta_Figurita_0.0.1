/* ========================================
   CARRUSEL
======================================== */

const slides =
    document.querySelectorAll(
        ".carousel-slide"
    );


const dots =
    document.querySelectorAll(
        ".carousel-dot"
    );


const btnPrev =
    document.querySelector(
        ".carousel-prev"
    );


const btnNext =
    document.querySelector(
        ".carousel-next"
    );


let slideActual = 0;



/* ========================================
   MOSTRAR SLIDE
======================================== */

function mostrarSlide(numero) {

    slides.forEach(
        function(slide, index) {

            slide.classList.toggle(
                "active",
                index === numero
            );

        }
    );


    dots.forEach(
        function(dot, index) {

            dot.classList.toggle(
                "active",
                index === numero
            );

        }
    );

}



/* ========================================
   SIGUIENTE
======================================== */

function siguienteSlide() {

    slideActual++;

    if (
        slideActual >= slides.length
    ) {

        slideActual = 0;

    }


    mostrarSlide(
        slideActual
    );

}



/* ========================================
   ANTERIOR
======================================== */

function anteriorSlide() {

    slideActual--;

    if (
        slideActual < 0
    ) {

        slideActual =
            slides.length - 1;

    }


    mostrarSlide(
        slideActual
    );

}



/* ========================================
   BOTONES
======================================== */

if (btnNext) {

    btnNext.addEventListener(
        "click",
        siguienteSlide
    );

}


if (btnPrev) {

    btnPrev.addEventListener(
        "click",
        anteriorSlide
    );

}



/* ========================================
   DOTS
======================================== */

dots.forEach(
    function(dot, index) {

        dot.addEventListener(
            "click",
            function() {

                slideActual =
                    index;

                mostrarSlide(
                    slideActual
                );

            }
        );

    }
);



/* ========================================
   AUTOMÁTICO
======================================== */

setInterval(
    siguienteSlide,
    6000
);



/* ========================================
   COLECCIONES DESTACADAS
======================================== */

const contenedorColecciones =
    document.getElementById(
        "featuredCollections"
    );


function cargarColeccionesDestacadas() {

    if (
        !contenedorColecciones
    ) {

        return;

    }


    const colecciones =
        obtenerColecciones();


    contenedorColecciones.innerHTML =
        "";


    if (
        colecciones.length === 0
    ) {

        contenedorColecciones.innerHTML = `

            <div class="featured-empty">

                <p>
                    Todavía no hay colecciones
                    disponibles.
                </p>

            </div>

        `;

        return;

    }


    /*
     * Mostramos las últimas
     * 3 colecciones.
     */

    const destacadas =
        colecciones
            .slice(-3)
            .reverse();


    destacadas.forEach(
        function(coleccion) {

            const card =
                document.createElement(
                    "a"
                );


            card.className =
                "featured-card";


            /*
             * Ajusta esta propiedad
             * cuando tengamos definida
             * la imagen de colección.
             */

            const imagen =
                coleccion.imagen
                    ? coleccion.imagen
                    : "";


            card.href =
                `colecciones/coleccion.html?id=${encodeURIComponent(
                    coleccion.id
                )}`;


            card.innerHTML = `

                <div class="featured-image">

                    ${
                imagen
                    ? `
                                <img
                                    src="${escapeHTML(
                        imagen
                    )}"
                                    alt="${escapeHTML(
                        coleccion.nombre
                    )}"
                                >
                              `
                    : `
                                <div
                                    style="
                                        width:100%;
                                        height:100%;
                                        display:flex;
                                        align-items:center;
                                        justify-content:center;
                                        font-size:48px;
                                    "
                                >
                                    📚
                                </div>
                              `
            }

                </div>


                <div class="featured-info">

                    <h3>

                        ${escapeHTML(
                coleccion.nombre
            )}

                    </h3>


                    <p>
                        Ver figuritas de esta colección
                    </p>


                    <span class="featured-link">

                        Ver colección →

                    </span>

                </div>

            `;


            contenedorColecciones.appendChild(
                card
            );

        }
    );

}



/* ========================================
   ESCAPAR HTML
======================================== */

function escapeHTML(
    texto
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        texto ?? "";


    return div.innerHTML;

}



/* ========================================
   INICIO
======================================== */

cargarColeccionesDestacadas();