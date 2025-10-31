const productos = [
 {
 nombre: 'Gato Siamés',
 descripcion: 'El gato siames es una raza de gato de origen tailandés, conocida por su elegante físico y su carácter vivaz. Se caracteriza por tener un cuerpo esbelto, una cabeza triangular, y ojos almendrados de color azul intenso.',
 precio: 283000.00,
 imagen: 'imagen1.jpg'
 },
 {
 nombre: 'Gato azul',
 descripcion: 'El gato azul ruso es una raza de aspecto refinado y pelaje gris azulado brillante. Es tranquilo, cariñoso y muy leal, conocido por su mirada profunda y su comportamiento elegante.',
 precio: 170000.00 ,
 imagen: 'imagen2.webp'
 },
 {
 nombre: 'Gato Maine Coon',
 descripcion: 'El gato Maine Coon es una de las razas más grandes y majestuosas, con un pelaje largo y espeso.',
 precio: 300000.00,
 imagen: 'imagen3.jpg'
 },
 {
 nombre: 'Gato Ragdoll',
 descripcion: 'El gato Ragdoll es una raza de temperamento dócil y afectuoso, conocida por relajarse completamente al ser cargado. Tiene un pelaje sedoso, ojos azules y un carácter tranquilo que lo hace ideal como compañero doméstico.',
 precio: 245000.00,
 imagen: 'imagen4.webp'
 }
];
const catalogo = document.getElementById('catalogo');
function crearTarjetaProducto(producto) {
const card = document.createElement('div');
card.className = 'producto-card';
const imagen = document.createElement('img');
imagen.src = producto.imagen;
imagen.alt = producto.nombre;
const titulo = document.createElement('h2');
titulo.textContent = producto.nombre;
const descripcion = document.createElement('p');
descripcion.textContent = producto.descripcion;
const precio = document.createElement('span');
precio.className = 'precio';
precio.textContent = `$${producto.precio.toFixed(2)}`;
const boton = document.createElement('button');
boton.className = 'btn-comprar';
boton.textContent = 'Comprar';
card.appendChild(imagen);
card.appendChild(titulo);
card.appendChild(descripcion);
card.appendChild(precio);
card.appendChild(boton);
return card;
}
function renderizarCatalogo() {
productos.forEach(producto => {
const tarjeta = crearTarjetaProducto(producto);
catalogo.appendChild(tarjeta);
});
}
window.onload = renderizarCatalogo;
