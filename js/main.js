const nombre = prompt("¿Cuál es tu nombre?");
const producto = prompt("¿Qué producto querés comprar?");
const precio = parseFloat(prompt("¿Cuál es el precio del producto?"));
const cantidad = parseInt(prompt("¿Cuántas unidades querés comprar?"));

const total = precio * cantidad;

const mensaje = `Hola ${nombre}, elegiste comprar ${cantidad} unidad/es de ${producto}. El total de tu compra es de $${total}.`;

console.log(mensaje);
alert(mensaje);