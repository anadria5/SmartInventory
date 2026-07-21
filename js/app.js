import { obtenerProductosAPI } from "./api.js";
import {
    db,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc
} from "./firebase.js";

const formulario = document.getElementById("formProducto");
const tabla = document.getElementById("tablaProductos");

const totalProductos = document.getElementById("totalProductos");
const stockTotal = document.getElementById("stockTotal");
const valorTotal = document.getElementById("valorTotal");

async function cargarProductos() {

    tabla.innerHTML = "";

    let total = 0;
    let stock = 0;
    let valor = 0;

    const consulta = await getDocs(collection(db, "productos"));

    consulta.forEach((documento) => {

        const producto = documento.data();

        total++;

        stock += producto.cantidad;

        valor += producto.precio * producto.cantidad;

        tabla.innerHTML += `
            <tr>

                <td>${producto.nombre}</td>

                <td>$${producto.precio}</td>

                <td>${producto.cantidad}</td>

                <td>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="eliminarProducto('${documento.id}')">

                        Eliminar

                    </button>

                </td>

            </tr>
        `;

    });

    totalProductos.textContent = total;
    stockTotal.textContent = stock;
    valorTotal.textContent = "$" + valor.toFixed(2);

}

formulario.addEventListener("submit", async (e) => {

    e.preventDefault();

    const boton = formulario.querySelector("button");

    const nombre = document.getElementById("nombre").value;

    const precio = Number(document.getElementById("precio").value);

    const cantidad = Number(document.getElementById("cantidad").value);

    if (!nombre || !precio || !cantidad) {

        alert("Complete todos los campos");

        return;

    }

    if (precio <= 0 || cantidad <= 0) {

        alert("El precio y la cantidad deben ser mayores que cero.");

        return;

    }

    boton.disabled = true;
    boton.textContent = "Guardando...";

    await addDoc(collection(db, "productos"), {

        nombre,
        precio,
        cantidad

    });

    formulario.reset();

    cargarProductos();

    boton.disabled = false;
    boton.textContent = "Guardar";

});

window.eliminarProducto = async function(id){

    const confirmar = confirm("¿Está seguro de eliminar este producto?");

    if(!confirmar) return;

    await deleteDoc(doc(db,"productos",id));

    cargarProductos();

}

cargarProductos();

document.getElementById("btnAPI").addEventListener("click", async () => {

    const productos = await obtenerProductosAPI();

    productos.slice(0,5).forEach(producto=>{

        console.log(producto);

    });

});