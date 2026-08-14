const STORAGE_KEYS = {

    COLECCIONES:
        "figuritas_colecciones",

    FIGURITAS:
        "figuritas_datos",

    SELECCION:
        "figuritas_seleccion"

};


/* ==============================
   COLECCIONES
============================== */

function obtenerColecciones() {

    const datos =
        localStorage.getItem(
            STORAGE_KEYS.COLECCIONES
        );


    return datos
        ? JSON.parse(datos)
        : [];

}


function guardarColecciones(colecciones) {

    localStorage.setItem(

        STORAGE_KEYS.COLECCIONES,

        JSON.stringify(colecciones)

    );

}


/* ==============================
   FIGURITAS
============================== */

function obtenerFiguritas() {

    const datos =
        localStorage.getItem(
            STORAGE_KEYS.FIGURITAS
        );


    return datos
        ? JSON.parse(datos)
        : [];

}


function guardarFiguritas(figuritas) {

    localStorage.setItem(

        STORAGE_KEYS.FIGURITAS,

        JSON.stringify(figuritas)

    );

}


/* ==============================
   SELECCIÓN
============================== */

function obtenerSeleccion() {

    const datos =
        localStorage.getItem(
            STORAGE_KEYS.SELECCION
        );


    return datos
        ? JSON.parse(datos)
        : [];

}


function guardarSeleccion(seleccion) {

    localStorage.setItem(

        STORAGE_KEYS.SELECCION,

        JSON.stringify(seleccion)

    );

}


/* ==============================
   ID
============================== */

function generarId() {

    return Date.now().toString();

}