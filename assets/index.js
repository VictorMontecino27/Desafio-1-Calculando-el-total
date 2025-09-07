// Precio base
let precio = 400000;

// Estado de cantidad
let cantidad = 0;

// Referencias al DOM (querySelector)
const precioSpan   = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector(".cantidad");
const totalSpan    = document.querySelector(".valor-total");

// Cargar valores iniciales
precioSpan.innerHTML   = precio;
cantidadSpan.innerHTML = cantidad;
totalSpan.innerHTML    = 0;

// Función para refrescar el total y la cantidad en pantalla
function actualizarUI() {
  cantidadSpan.innerHTML = cantidad;
  totalSpan.innerHTML = precio * cantidad;
}

// Eventos onClick pedidos en el enunciado
function sumar() {
  cantidad++;
  actualizarUI();
}

function restar() {
  if (cantidad > 0) {      // evita cantidades negativas
    cantidad--;
    actualizarUI();
  }
}
