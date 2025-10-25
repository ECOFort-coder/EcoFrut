let carrito = [];

function agregarAlCarrito(producto, precio) {
  const itemExistente = carrito.find(item => item.producto === producto);
  if(itemExistente){
    itemExistente.cantidad += 1;
  } else {
    carrito.push({ producto, precio, cantidad: 1 });
  }
  actualizarCarrito();
}

function eliminarDelCarrito(producto) {
  carrito = carrito.filter(item => item.producto !== producto);
  actualizarCarrito();
}

function disminuirCantidad(producto) {
  const item = carrito.find(item => item.producto === producto);
  if(item){
    item.cantidad -= 1;
    if(item.cantidad <= 0){
      eliminarDelCarrito(producto);
    } else {
      actualizarCarrito();
    }
  }
}

function aumentarCantidad(producto) {
  const item = carrito.find(item => item.producto === producto);
  if(item){
    item.cantidad += 1;
    actualizarCarrito();
  }
}

function actualizarCarrito() {
  const lista = document.getElementById("lista-carrito");
  const totalTexto = document.getElementById("total");

  lista.innerHTML = "";
  let total = 0;

  carrito.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.producto} - $${item.precio} x ${item.cantidad} 
      <button onclick="disminuirCantidad('${item.producto}')">➖</button>
      <button onclick="aumentarCantidad('${item.producto}')">➕</button>
      <button onclick="eliminarDelCarrito('${item.producto}')">❌</button>
    `;
    lista.appendChild(li);
    total += item.precio * item.cantidad;
  });

  totalTexto.textContent = `Total: $${total} MXN`;
}
