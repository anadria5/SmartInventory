export async function obtenerProductosAPI() {

    try {

        const respuesta = await fetch("https://dummyjson.com/products");

        const datos = await respuesta.json();

        return datos.products;

    } catch (error) {

        console.error("Error al obtener la API:", error);

        return [];

    }

}