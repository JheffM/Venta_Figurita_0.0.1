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


    if (!datos) {
        return [];
    }


    try {

        const colecciones =
            JSON.parse(datos);


        return Array.isArray(colecciones)
            ? colecciones
            : [];


    } catch (error) {

        console.error(
            "Error al obtener las colecciones:",
            error
        );


        return [];

    }

}


function guardarColecciones(
    colecciones
) {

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


    if (!datos) {
        return [];
    }


    try {

        const figuritas =
            JSON.parse(datos);


        return Array.isArray(figuritas)
            ? figuritas
            : [];


    } catch (error) {

        console.error(
            "Error al obtener las figuritas:",
            error
        );


        return [];

    }

}


function guardarFiguritas(
    figuritas
) {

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


    if (!datos) {
        return [];
    }


    try {

        const seleccion =
            JSON.parse(datos);


        return Array.isArray(seleccion)
            ? seleccion
            : [];


    } catch (error) {

        console.error(
            "Error al obtener la selección:",
            error
        );


        return [];

    }

}


function guardarSeleccion(
    seleccion
) {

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