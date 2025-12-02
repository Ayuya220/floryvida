// ======================================================
// 01. UTILIDADES GENERALES
// ======================================================
function getPaginaActual() {
  return document.body.dataset.page || "";
}

function cargarFragmento(ruta, contenedorId, callback) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  fetch(ruta)
    .then(res => res.text())
    .then(html => {
      contenedor.innerHTML = html;
      if (typeof callback === "function") callback();
    })
    .catch(err => console.error("Error cargando fragmento:", ruta, err));
}

function formatearPesos(valor) {
  return "$" + Number(valor || 0).toLocaleString("es-CL");
}

function formatearFechaISOaLindo(fechaISO) {
  if (!fechaISO) return "-";
  const d = new Date(fechaISO);
  if (Number.isNaN(d.getTime())) return fechaISO;
  return d.toLocaleDateString("es-CL", {
    year: "numeric",
    month: "short",
    day: "2-digit"
  });
}
// =============================================
// PRODUCTOS — CRUD COMPLETO LOCALSTORAGE
// =============================================
function getProductos() {
  const lista = JSON.parse(localStorage.getItem("productos")) || [];
  return lista;
}

function guardarProductos(lista) {
  localStorage.setItem("productos", JSON.stringify(lista));
}
// FORMULARIO NUEVO PRODUCTO
function adminNuevoProducto() {
  mostrarFormularioProducto(null);
}

// FORMULARIO EDITAR PRODUCTO
function adminEditarProducto(index) {
  mostrarFormularioProducto(index);
}
function mostrarFormularioProducto(index) {
  const cont = document.getElementById("admin-form-producto");
  const productos = getProductos();

  const modo = index === null ? "Crear" : "Editar";
  const p = index !== null ? productos[index] : {
    nombre: "",
    precio: "",
    descripcion: "",
    etiqueta: "",
    imagen: ""
  };

  cont.innerHTML = `
    <div class="admin-box-form">
      <h2>${modo} producto</h2>

      <label>Nombre</label>
      <input id="adm-nombre" value="${p.nombre}">

      <label>Precio</label>
      <input id="adm-precio" type="number" value="${p.precio}">

      <label>Descripción</label>
      <textarea id="adm-desc">${p.descripcion}</textarea>

      <label>Etiqueta</label>
      <select id="adm-etiqueta">
        <option value="">(ninguna)</option>
        <option value="Destacado" ${p.etiqueta==="Destacado"?"selected":""}>Destacado</option>
        <option value="Novedad" ${p.etiqueta==="Novedad"?"selected":""}>Novedad</option>
        <option value="Oferta" ${p.etiqueta==="Oferta"?"selected":""}>Oferta</option>
      </select>

      <label>Nombre de imagen</label>
      <input id="adm-imagen" value="${p.imagen}" placeholder="ej: producto-01.jpg">

      <button class="boton-primario" onclick="guardarFormularioProducto(${index})">Guardar</button>
    </div>
  `;
}
function guardarFormularioProducto(index) {
  const nombre = document.getElementById("adm-nombre").value.trim();
  const precio = Number(document.getElementById("adm-precio").value);
  const descripcion = document.getElementById("adm-desc").value.trim();
  const etiqueta = document.getElementById("adm-etiqueta").value;
  const imagen = document.getElementById("adm-imagen").value.trim();

  if (!nombre || !precio || !imagen) {
    alert("Nombre, precio e imagen son obligatorios.");
    return;
  }

  const productos = getProductos();

  const data = {
    id: index === null ? "P-" + (productos.length + 1) : productos[index].id,
    nombre,
    precio,
    descripcion,
    etiqueta,
    imagen
  };

  if (index === null) {
    productos.push(data);
  } else {
    productos[index] = data;
  }

  guardarProductos(productos);

  document.getElementById("admin-form-producto").innerHTML = "";
  cargarProductosAdmin();

  alert("Producto guardado correctamente 💐");
}

// ======================================================
// 02. CARRITO (LOCALSTORAGE)
// ======================================================
function inicializarCarrito() {
  renderizarCarrito();
  actualizarCarritoUI();
}

function getCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(data) {
  localStorage.setItem("carrito", JSON.stringify(data));
}
function actualizarCarritoUI() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  // Calcular subtotal
  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  // IVA 19%
  const iva = subtotal * 0.19;

  // Total final
  const total = subtotal + iva;

  // Actualizar UI
  const elSubtotal = document.getElementById("carrito-subtotal");
  const elIva = document.getElementById("carrito-iva");
  const elTotal = document.getElementById("carrito-total");

  if (elSubtotal) elSubtotal.textContent = formatearPesos(subtotal);
  if (elIva) elIva.textContent = formatearPesos(iva);
  if (elTotal) elTotal.textContent = formatearPesos(total);
}

// =============================================
// PRODUCTOS — CRUD COMPLETO LOCALSTORAGE
// =============================================
function getProductos() {
  const lista = JSON.parse(localStorage.getItem("productos")) || [];
  return lista;
}

function guardarProductos(lista) {
  localStorage.setItem("productos", JSON.stringify(lista));
}
// FORMULARIO NUEVO PRODUCTO
function adminNuevoProducto() {
  mostrarFormularioProducto(null);
}

// FORMULARIO EDITAR PRODUCTO
function adminEditarProducto(index) {
  mostrarFormularioProducto(index);
}
function mostrarFormularioProducto(index) {
  const cont = document.getElementById("admin-form-producto");
  const productos = getProductos();

  const modo = index === null ? "Crear" : "Editar";
  const p = index !== null ? productos[index] : {
    nombre: "",
    precio: "",
    descripcion: "",
    etiqueta: "",
    imagen: ""
  };

  cont.innerHTML = `
    <div class="admin-box-form">
      <h2>${modo} producto</h2>

      <label>Nombre</label>
      <input id="adm-nombre" value="${p.nombre}">

      <label>Precio</label>
      <input id="adm-precio" type="number" value="${p.precio}">

      <label>Descripción</label>
      <textarea id="adm-desc">${p.descripcion}</textarea>

      <label>Etiqueta</label>
      <select id="adm-etiqueta">
        <option value="">(ninguna)</option>
        <option value="Destacado" ${p.etiqueta==="Destacado"?"selected":""}>Destacado</option>
        <option value="Novedad" ${p.etiqueta==="Novedad"?"selected":""}>Novedad</option>
        <option value="Oferta" ${p.etiqueta==="Oferta"?"selected":""}>Oferta</option>
      </select>

      <label>Nombre de imagen</label>
      <input id="adm-imagen" value="${p.imagen}" placeholder="ej: producto-01.jpg">

      <button class="boton-primario" onclick="guardarFormularioProducto(${index})">Guardar</button>
    </div>
  `;
}
function guardarFormularioProducto(index) {
  const nombre = document.getElementById("adm-nombre").value.trim();
  const precio = Number(document.getElementById("adm-precio").value);
  const descripcion = document.getElementById("adm-desc").value.trim();
  const etiqueta = document.getElementById("adm-etiqueta").value;
  const imagen = document.getElementById("adm-imagen").value.trim();

  if (!nombre || !precio || !imagen) {
    alert("Nombre, precio e imagen son obligatorios.");
    return;
  }

  const productos = getProductos();

  const data = {
    id: index === null ? "P-" + (productos.length + 1) : productos[index].id,
    nombre,
    precio,
    descripcion,
    etiqueta,
    imagen
  };

  if (index === null) {
    productos.push(data);
  } else {
    productos[index] = data;
  }

  guardarProductos(productos);

  document.getElementById("admin-form-producto").innerHTML = "";
  cargarProductosAdmin();

  alert("Producto guardado correctamente 💐");
}

// ======================================================
// 03. PEDIDOS (MOCK + LOCALSTORAGE)
// ======================================================
// ======================================================
// PEDIDOS — CRUD LOCALSTORAGE
// ======================================================

function getPedidos() {
  return JSON.parse(localStorage.getItem("pedidos")) || [];
}

function guardarPedidos(lista) {
  localStorage.setItem("pedidos", JSON.stringify(lista));
}

// ======================================================
// 04. SUSCRIPCIÓN FLORAL
// ======================================================
function getSuscripcion() {
  return JSON.parse(localStorage.getItem("suscripcion")) || null;
}

function guardarSuscripcion(data) {
  localStorage.setItem("suscripcion", JSON.stringify(data));
}

function eliminarSuscripcion() {
  localStorage.removeItem("suscripcion");
}

// ======================================================
// 05. ESTADOS PASTEL
// ======================================================
function obtenerClaseEstado(estado) {
  const e = estado.toLowerCase();
  if (e.includes("recibido")) return "estado-chip--recibido";
  if (e.includes("preparando")) return "estado-chip--preparando";
  if (e.includes("camino")) return "estado-chip--en-camino";
  if (e.includes("retirar")) return "estado-chip--para-retirar";
  if (e.includes("completado")) return "estado-chip--completado";
  if (e.includes("cancelado")) return "estado-chip--cancelado";
  return "estado-chip--recibido";
}

function esCancelable(estado) {
  const e = estado.toLowerCase();
  return e.includes("recibido") || e.includes("preparando");
}

// ======================================================
// 06. INICIALIZACIÓN GLOBAL DE PÁGINA
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  cargarFragmento("header.html", "header", inicializarHeader);
  cargarFragmento("footer.html", "footer");

  cargarCarritoEnPantalla();
  inicializarDetalleProducto();
  inicializarMisPedidos();
  inicializarDetallePedido();
  inicializarSuscripcion();
  inicializarPanelSuscripcion();
  inicializarCheckout();
  inicializarDespacho();
  inicializarRegistro();
  inicializarMidasCarrusel();
});

// ======================================================
// 07. HEADER (MENÚ BASE)
// ======================================================
function inicializarHeader() {
  const nav = document.querySelector(".navegacion-principal");
  const botonMenu = document.querySelector(".boton-menu-movil");

  if (botonMenu && nav) {
    botonMenu.addEventListener("click", () => {
      nav.classList.toggle("activa");
    });
  }

  const pagina = getPaginaActual();
  document.querySelectorAll(".navegacion-principal a").forEach(a => {
    const href = a.getAttribute("href") || "";
    if (
      (pagina === "inicio" && href.includes("index")) ||
      (pagina === "catalogo" && href.includes("catalogo")) ||
      (pagina === "nosotros" && href.includes("nosotros")) ||
      (pagina === "contacto" && href.includes("contacto")) ||
      (pagina === "mis-pedidos" && href.includes("mis-pedidos")) ||
      (pagina === "suscripcion" && href.includes("suscripcion")) ||
      (pagina === "mi-suscripcion" && href.includes("mi-suscripcion"))
    ) {
      a.classList.add("activo");
    }
  });

  document.addEventListener("click", (e) => {
    const btnCarrito = e.target.closest(".boton-carrito, .boton-icono.boton-carrito");
    if (btnCarrito) window.location.href = "carrito.html";
  });

  aplicarHeaderSegunRol();
}

// ======================================================
// 08. LISTENER GLOBAL (CLICKS)
// ======================================================
document.addEventListener("click", (e) => {

  // ---------- AGREGAR AL CARRITO ----------
  const btnAgregar = e.target.closest(".boton-primario");
  if (btnAgregar && btnAgregar.textContent.toLowerCase().includes("agregar")) {

    const tarjeta = btnAgregar.closest(".tarjeta-producto");

    // Desde detalle
    if (getPaginaActual() === "detalle" && !tarjeta) {
      const titulo = document.getElementById("detalle-titulo")?.textContent.trim();
      const precio = document.getElementById("detalle-precio")?.textContent.trim();
      const imagen = document.getElementById("detalle-imagen")?.src;
      const descripcion = document.getElementById("detalle-descripcion-larga")?.textContent.trim();
      const etiqueta = document.getElementById("detalle-etiqueta")?.textContent.trim() || "";

      const producto = { titulo, precio, imagen, descripcion, etiqueta };

      const carrito = getCarrito();
      carrito.push(producto);
      guardarCarrito(carrito);

      alert("Producto agregado al carrito 💐");
      return;
    }

    // Desde tarjeta clásica
    if (tarjeta) {
      const p = obtenerDatosDesdeTarjeta(tarjeta);
      const carrito = getCarrito();
      carrito.push(p);
      guardarCarrito(carrito);

      alert("Producto agregado al carrito 💐");
      return;
    }
  }

  // ---------- CLICK EN TARJETA → DETALLE ----------
  const tarjetaClick = e.target.closest(".tarjeta-producto");
  if (
    tarjetaClick &&
    !e.target.closest(".boton-primario") &&
    !e.target.closest(".boton-secundario")
  ) {
    const datos = obtenerDatosDesdeTarjeta(tarjetaClick);
    localStorage.setItem("productoDetalle", JSON.stringify(datos));
    window.location.href = "detalle.html";
    return;
  }

  // ---------- ELIMINAR DEL CARRITO ----------
  if (e.target.classList.contains("carrito-eliminar")) {
    const index = e.target.dataset.id;
    const carrito = getCarrito();
    carrito.splice(index, 1);
    guardarCarrito(carrito);
    location.reload();
    return;
  }

  // ---------- VER DETALLE PEDIDO ----------
  const btnVerDetalle = e.target.closest(".btn-ver-detalle");
  if (btnVerDetalle) {
    const id = btnVerDetalle.dataset.id;
    const pedidos = getPedidos();
    const pedido = pedidos.find(p => p.id === id);
    localStorage.setItem("pedidoDetalle", JSON.stringify(pedido));
    window.location.href = "detalle-pedido.html";
    return;
  }

  // ---------- REPETIR PEDIDO ----------
  const btnRepetir = e.target.closest(".btn-repetir, .btn-dp-repetir");
  if (btnRepetir) {
    const id = btnRepetir.dataset.id;
    const pedidos = getPedidos();
    const pedido = pedidos.find(p => p.id === id) || JSON.parse(localStorage.getItem("pedidoDetalle") || "null");

    if (pedido && Array.isArray(pedido.productos)) {
      const carrito = getCarrito();
      pedido.productos.forEach(prod => {
        carrito.push({
          titulo: prod.nombre,
          precio: formatearPesos(prod.precioUnitario),
          imagen: pedido.imagen,
          descripcion: "",
          etiqueta: ""
        });
      });
      guardarCarrito(carrito);
      alert("Hemos agregado los productos de este pedido al carrito 💐");
    }
    return;
  }

  // ---------- CANCELAR PEDIDO ----------
  const btnCancelar = e.target.closest(".btn-cancelar-pedido");
  if (btnCancelar) {
    const id = btnCancelar.dataset.id;
    let pedidos = getPedidos();
    const idx = pedidos.findIndex(p => p.id === id);

    if (idx >= 0 && esCancelable(pedidos[idx].estado)) {
      pedidos[idx].estado = "Cancelado";
      guardarPedidos(pedidos);
      alert("Tu pedido ha sido cancelado.");
      renderPedidos();
    }
    return;
  }

  // ---------- SUSCRIPCIÓN ----------
  const cardSus = e.target.closest(".sus-card");
  if (cardSus) {
    document.querySelectorAll(".sus-card").forEach(c => c.classList.remove("sus-card--activo"));
    cardSus.classList.add("sus-card--activo");
    actualizarTotalSuscripcion();
    return;
  }

  const cardEstilo = e.target.closest(".estilo-card");
  if (cardEstilo) {
    document.querySelectorAll(".estilo-card").forEach(c => c.classList.remove("estilo-card--activo"));
    cardEstilo.classList.add("estilo-card--activo");
    return;
  }

  const chipTam = e.target.closest(".chip-tamano");
  if (chipTam) {
    document.querySelectorAll(".chip-tamano").forEach(c => c.classList.remove("chip-seleccion--activo"));
    chipTam.classList.add("chip-seleccion--activo");
    actualizarTotalSuscripcion();
    return;
  }

  if (e.target.id === "sus-confirmar") {
    confirmarSuscripcion();
    return;
  }

  // ---------- PAUSAR / CANCELAR SUSCRIPCIÓN ----------
  if (e.target.classList.contains("btn-sus-pausar")) {
    const s = getSuscripcion();
    if (s) {
      s.estado = s.estado === "activa" ? "pausada" : "activa";
      guardarSuscripcion(s);
      inicializarPanelSuscripcion();
    }
    return;
  }

  if (e.target.classList.contains("btn-sus-cancelar")) {
    if (confirm("¿Seguro que deseas cancelar tu suscripción floral?")) {
      eliminarSuscripcion();
      inicializarPanelSuscripcion();
    }
    return;
  }
});

// ======================================================
// 09. OBTENER DATOS DESDE TARJETA
// ======================================================
function obtenerDatosDesdeTarjeta(tarjeta) {
  return {
    titulo: tarjeta.querySelector(".tarjeta-producto-titulo")?.textContent.trim() || "Arreglo Flor y Vida",
    descripcion: tarjeta.querySelector(".tarjeta-producto-descripcion")?.textContent.trim() || "",
    precio: tarjeta.querySelector(".tarjeta-producto-precio")?.textContent.trim() || "$0",
    imagen: tarjeta.querySelector("img")?.getAttribute("src") || "",
    etiqueta: tarjeta.querySelector(".tarjeta-producto-etiqueta")?.textContent.trim() || ""
  };
}

// ======================================================
// 10. CARRITO EN CARRITO.HTML
// ======================================================
function cargarCarritoEnPantalla() {
  if (getPaginaActual() !== "carrito") return;

  const cont = document.querySelector(".carrito-items");
  if (!cont) return;

  const carrito = getCarrito();
  cont.innerHTML = "";

  if (!carrito.length) {
    cont.innerHTML = "<p>Tu carrito está vacío por ahora 💐</p>";
  }

  carrito.forEach((p, i) => {
    const item = document.createElement("div");
    item.classList.add("carrito-item");
    item.innerHTML = `
      <img src="${p.imagen}" alt="${p.titulo}">
      <div class="carrito-detalle">
        <h3>${p.titulo}</h3>
        <p>${p.precio}</p>
      </div>
      <button class="boton-secundario carrito-eliminar" data-id="${i}">Eliminar</button>
    `;
    cont.appendChild(item);
  });

  const total = carrito.reduce((acc, p) => {
    const valor = Number((p.precio || "").replace(/[^\d]/g, ""));
    return acc + valor;
  }, 0);

  const totalEl = document.querySelector(".carrito-total strong");
  if (totalEl) totalEl.textContent = formatearPesos(total);
}

// ======================================================
// 11. DETALLE PRODUCTO
// ======================================================
function inicializarDetalleProducto() {
  if (getPaginaActual() !== "detalle") return;

  const data = JSON.parse(localStorage.getItem("productoDetalle") || "null");
  if (!data) return;

  document.getElementById("detalle-titulo").textContent = data.titulo;
  document.getElementById("detalle-precio").textContent = data.precio;

  const img = document.getElementById("detalle-imagen");
  img.src = data.imagen;
  img.alt = data.titulo;

  const desc = data.descripcion || "Un arreglo floral pensado para acompañar tus momentos especiales.";
  document.getElementById("detalle-resumen").textContent = desc;

  document.getElementById("detalle-descripcion-larga").textContent =
    data.descripcion?.length ? data.descripcion :
    "Este arreglo floral está diseñado para entregar calidez, elegancia y un toque de distinción en cada pétalo.";

  const etiquetaEl = document.getElementById("detalle-etiqueta");
  if (data.etiqueta) {
    etiquetaEl.textContent = data.etiqueta;
    etiquetaEl.style.display = "inline-block";
  } else {
    etiquetaEl.style.display = "none";
  }
}

// ======================================================
// 12. MIS PEDIDOS
// ======================================================
function inicializarMisPedidos() {
  if (getPaginaActual() !== "mis-pedidos") return;

  const chipsEstado = document.querySelectorAll(".chip-estado");
  const desdeInput = document.getElementById("filtro-desde");
  const hastaInput = document.getElementById("filtro-hasta");

  chipsEstado.forEach(chip => {
    chip.addEventListener("click", () => {
      chipsEstado.forEach(c => c.classList.remove("chip-filtro--activo"));
      chip.classList.add("chip-filtro--activo");
      renderPedidos();
    });
  });

  desdeInput?.addEventListener("change", renderPedidos);
  hastaInput?.addEventListener("change", renderPedidos);

  renderPedidos();
}

function renderPedidos() {
  if (getPaginaActual() !== "mis-pedidos") return;

  const cont = document.getElementById("lista-pedidos");
  const pedidos = getPedidos();

  const chipActivo = document.querySelector(".chip-estado.chip-filtro--activo");
  const estadoFiltro = chipActivo ? chipActivo.dataset.estado : "todos";

  const desde = document.getElementById("filtro-desde")?.value || "";
  const hasta = document.getElementById("filtro-hasta")?.value || "";

  const filtrados = pedidos.filter(p => {
    let ok = true;

    if (estadoFiltro !== "todos") ok = ok && p.estado === estadoFiltro;
    if (desde) ok = ok && p.fecha >= desde;
    if (hasta) ok = ok && p.fecha <= hasta;

    return ok;
  });

  cont.innerHTML = "";

  if (!filtrados.length) {
    cont.innerHTML = "<p>No encontramos pedidos con esos filtros 💐</p>";
    return;
  }

  filtrados.forEach(p => {
    const card = document.createElement("article");
    card.classList.add("pedido-card");

    const cancelable = esCancelable(p.estado);
    const claseEstado = obtenerClaseEstado(p.estado);

    card.innerHTML = `
      <div class="pedido-imagen">
        <img src="${p.imagen}" alt="${p.resumen}">
      </div>

      <div class="pedido-info">
        <div class="pedido-linea-superior">
          <span class="pedido-numero">Pedido ${p.numero}</span>
          <span class="pedido-fecha">${formatearFechaISOaLindo(p.fecha)}</span>
        </div>
        <p class="pedido-resumen">${p.resumen}</p>
        <div class="pedido-linea-inferior">
          <span class="pedido-total">Total: ${formatearPesos(p.total)}</span>
        </div>
      </div>

      <div class="pedido-estado-acciones">
        <span class="estado-chip ${claseEstado}">${p.estado}</span>

        <button class="boton-secundario btn-ver-detalle" data-id="${p.id}">
          Ver detalle
        </button>

        <button class="boton-primario btn-repetir" data-id="${p.id}">
          Repetir
        </button>

        ${cancelable ? `
          <button class="boton-secundario btn-cancelar-pedido" data-id="${p.id}">
            Cancelar
          </button>` : ""}
      </div>
    `;

    cont.appendChild(card);
  });
}

// ======================================================
// 13. DETALLE DE PEDIDO
// ======================================================
function inicializarDetallePedido() {
  if (getPaginaActual() !== "detalle-pedido") return;

  const pedido = JSON.parse(localStorage.getItem("pedidoDetalle") || "null");
  if (!pedido) return;

  document.getElementById("dp-numero").textContent = pedido.numero;
  document.getElementById("dp-fecha").textContent = formatearFechaISOaLindo(pedido.fecha);
  document.getElementById("dp-metodo").textContent = pedido.metodoEntrega;
  document.getElementById("dp-fecha-entrega").textContent = formatearFechaISOaLindo(pedido.fechaEntrega);
  document.getElementById("dp-horario").textContent = pedido.horario;
  document.getElementById("dp-direccion").textContent = pedido.direccion;
  document.getElementById("dp-cod-postal").textContent = pedido.codigoPostal || "-";
  document.getElementById("dp-contacto").textContent = pedido.contacto || "-";

  const estadoEl = document.getElementById("dp-estado");
  estadoEl.textContent = pedido.estado;
  estadoEl.classList.add(obtenerClaseEstado(pedido.estado));

  const tbody = document.getElementById("dp-productos");
  tbody.innerHTML = "";

  let total = 0;

  (pedido.productos || []).forEach(prod => {
    const subtotal = prod.cantidad * prod.precioUnitario;
    total += subtotal;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${prod.nombre}</td>
      <td>${prod.cantidad}</td>
      <td>${formatearPesos(prod.precioUnitario)}</td>
      <td>${formatearPesos(subtotal)}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("dp-total").textContent = formatearPesos(total);
}

// ======================================================
// 14. SUSCRIPCIÓN (CREAR)
// ======================================================
function inicializarSuscripcion() {
  if (getPaginaActual() !== "suscripcion") return;

  document.getElementById("sus-dia")?.addEventListener("change", actualizarTotalSuscripcion);
  actualizarTotalSuscripcion();
}

function actualizarTotalSuscripcion() {
  if (getPaginaActual() !== "suscripcion") return;

  const plan = document.querySelector(".sus-card.sus-card--activo");
  const tamano = document.querySelector(".chip-tamano.chip-seleccion--activo");

  let total = 0;

  if (plan) {
    if (plan.dataset.plan === "semanal") total = 19990;
    if (plan.dataset.plan === "quincenal") total = 24990;
    if (plan.dataset.plan === "mensual") total = 29990;
  }

  if (tamano) {
    if (tamano.dataset.tamano === "deluxe") total += 4000;
    if (tamano.dataset.tamano === "premium") total += 8000;
  }

  document.getElementById("sus-total-monto").textContent = formatearPesos(total);
}

function confirmarSuscripcion() {
  const plan = document.querySelector(".sus-card.sus-card--activo");
  const estilo = document.querySelector(".estilo-card.estilo-card--activo");
  const tamano = document.querySelector(".chip-tamano.chip-seleccion--activo");
  const dia = document.getElementById("sus-dia").value;

  if (!plan || !estilo || !tamano || !dia) {
    alert("Por favor completa todos los campos de tu suscripción 💐");
    return;
  }

  const total = Number(document.getElementById("sus-total-monto").textContent.replace(/[^\d]/g, ""));

  const sus = {
    plan: plan.dataset.plan,
    estilo: estilo.dataset.estilo,
    tamano: tamano.dataset.tamano,
    dia,
    total,
    estado: "activa",
    fechaInicio: new Date().toISOString().slice(0, 10)
  };

  guardarSuscripcion(sus);

  alert("¡Tu suscripción floral ha sido creada con éxito! 🌸");
  window.location.href = "mi-suscripcion.html";
}

// ======================================================
// 15. PANEL DE SUSCRIPCIÓN
// ======================================================
function inicializarPanelSuscripcion() {
  if (getPaginaActual() !== "mi-suscripcion") return;

  const cont = document.getElementById("panel-suscripcion");
  const sus = getSuscripcion();

  if (!sus) {
    cont.innerHTML = `
      <div class="sus-panel-vacio">
        <p>Aún no tienes una suscripción floral 🌸</p>
        <button class="boton-primario" onclick="window.location.href='suscripcion.html'">
          Crear suscripción
        </button>
      </div>`;
    return;
  }

  cont.innerHTML = `
    <div class="sus-panel-info">
      <h3>Tu suscripción</h3>
      <p><strong>Plan:</strong> ${sus.plan}</p>
      <p><strong>Estilo:</strong> ${sus.estilo}</p>
      <p><strong>Tamaño:</strong> ${sus.tamano}</p>
      <p><strong>Día de entrega:</strong> ${sus.dia}</p>
      <p><strong>Total:</strong> ${formatearPesos(sus.total)}</p>
      <p><strong>Estado:</strong> ${sus.estado}</p>
    </div>

    <div class="sus-panel-acciones">
      <button class="boton-secundario btn-sus-pausar">
        ${sus.estado === "activa" ? "Pausar" : "Reanudar"}
      </button>
      <button class="boton-secundario btn-sus-cancelar">Cancelar suscripción</button>
    </div>
  `;
}

// ======================================================
// 16. SISTEMA DE LOGIN / ROLES
// ======================================================
const credenciales = [
  { correo: "cliente1@gmail.com", password: "cliente123", rol: "cliente", nombre: "Cliente Uno" },
  { correo: "maria@florvida.cl", password: "flores2025", rol: "cliente", nombre: "María" },

  { correo: "admin1@florvida.cl", password: "admin123", rol: "admin", nombre: "Administrador 1" },
  { correo: "sofia.admin@florvida.cl", password: "gestion2025", rol: "admin", nombre: "Sofía Admin" },

  { correo: "despacho1@florvida.cl", password: "ruta123", rol: "despachador", nombre: "Despacho Uno" },
  { correo: "camilo.rutas@florvida.cl", password: "entregas2025", rol: "despachador", nombre: "Camilo" }
];

function iniciarSesion(correo, password) {
  const registrados = getUsuariosRegistrados();
  const userReg = registrados.find(u => u.correo === correo && u.password === password);

  if (userReg) {
    localStorage.setItem("sesionUsuario", JSON.stringify(userReg));
    return userReg;
  }

  const predef = credenciales.find(
    u => u.correo === correo && u.password === password
  );

  if (predef) {
    localStorage.setItem("sesionUsuario", JSON.stringify(predef));
  }

  return predef || null;
}

function cerrarSesion() {
  localStorage.removeItem("sesionUsuario");
  window.location.href = "login.html";
}

function getSesion() {
  return JSON.parse(localStorage.getItem("sesionUsuario")) || null;
}

if (getPaginaActual() === "login") {
  document.getElementById("login-enviar")?.addEventListener("click", () => {
    const correo = document.getElementById("login-correo").value.trim();
    const pass = document.getElementById("login-password").value.trim();
    const errorEl = document.getElementById("login-error");

    const result = iniciarSesion(correo, pass);

    if (!result) {
      errorEl.textContent = "Correo o contraseña incorrectos 😢";
      return;
    }

    if (result.rol === "cliente") window.location.href = "index.html";
    if (result.rol === "admin") window.location.href = "admin-dashboard.html";
    if (result.rol === "despachador") window.location.href = "despacho.html";
  });
}

// ======================================================
// 17. HEADER DINÁMICO SEGÚN ROL
// ======================================================
function aplicarHeaderSegunRol() {
  const sesion = getSesion();

  const btnLoginRosa = document.querySelector(".boton-login-rosa");
  const nav = document.querySelector(".navegacion-principal");

  if (!btnLoginRosa || !nav) return;

  // RESET: restauramos el menú base desde el HTML
  nav.innerHTML = `
    <a href="index.html">Inicio</a>
    <a href="catalogo.html">Catálogo</a>
    <a href="nosotros.html">Nosotros</a>
    <a href="contacto.html">Contacto</a>
  `;

  // VISITANTE → Mostrar botón rosa
  if (!sesion) {
    btnLoginRosa.style.display = "inline-block";
    return;
  }

  // LOGUEADO → Ocultar botón rosa
  btnLoginRosa.style.display = "none";

  // CLIENTE
  if (sesion.rol === "cliente") {
    nav.innerHTML += `
      <a href="mis-pedidos.html">Mis pedidos</a>
      <a href="suscripcion.html">Suscripción</a>
      <a href="#" onclick="cerrarSesion()">Cerrar sesión</a>
    `;
  }

  // ADMIN
  if (sesion.rol === "admin") {
    nav.innerHTML = `
      <a href="admin-dashboard.html">Panel Admin</a>
      <a href="admin-productos.html">Productos</a>
      <a href="admin-pedidos.html">Pedidos</a>
      <a href="admin-usuarios.html">Usuarios</a>
      <a href="#" onclick="cerrarSesion()">Cerrar sesión</a>
    `;
  }

  // DESPACHADOR
  if (sesion.rol === "despachador") {
    nav.innerHTML = `
      <a href="despacho.html">Mis Entregas</a>
      <a href="#" onclick="cerrarSesion()">Cerrar sesión</a>
    `;
  }
}

// ======================================================
// 18. CHECKOUT
// ======================================================
function inicializarCheckout() {
  if (getPaginaActual() !== "checkout") return;

  const chips = document.querySelectorAll(".chip-entrega");
  const formDelivery = document.getElementById("delivery-form");

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("chip-entrega--activo"));
      chip.classList.add("chip-entrega--activo");

      formDelivery.style.display = chip.dataset.tipo === "delivery" ? "block" : "none";
      actualizarResumenCheckout();
    });
  });

  actualizarResumenCheckout();

  document.getElementById("chk-confirmar").addEventListener("click", confirmarCheckout);
}

function actualizarResumenCheckout() {
  const carrito = getCarrito();

  const subtotal = carrito.reduce((acc, p) => {
    const valor = Number((p.precio || "0").replace(/[^\d]/g, ""));
    return acc + valor;
  }, 0);

  const chipDelivery = document.querySelector(".chip-entrega--activo");
  const delivery = chipDelivery?.dataset.tipo === "delivery" ? 3990 : 0;

  const total = subtotal + delivery;

  document.getElementById("chk-subtotal").textContent = formatearPesos(subtotal);
  document.getElementById("chk-delivery").textContent = formatearPesos(delivery);
  document.getElementById("chk-total").textContent = formatearPesos(total);
}

function confirmarCheckout() {
  const chipDelivery = document.querySelector(".chip-entrega--activo");

  if (!chipDelivery) {
    alert("Selecciona un método de entrega 💐");
    return;
  }

  const tipo = chipDelivery.dataset.tipo;
  let datosEntrega = {};

  if (tipo === "delivery") {
    const nombre = document.getElementById("chk-nombre").value.trim();
    const direccion = document.getElementById("chk-direccion").value.trim();
    const comuna = document.getElementById("chk-comuna").value;
    const codigoPostal = document.getElementById("chk-codpostal").value.trim();
    const telefono = document.getElementById("chk-telefono").value.trim();

    if (!nombre || !direccion || !comuna || !codigoPostal || !telefono) {
      alert("Por favor completa todos los datos de entrega 💐");
      return;
    }

    if (!/^\d{7}$/.test(codigoPostal)) {
      alert("El código postal debe tener exactamente 7 dígitos.");
      return;
    }

    datosEntrega = { nombre, direccion, comuna, codigoPostal, telefono };
  }

  const fecha = document.getElementById("chk-fecha").value;
  const horario = document.getElementById("chk-horario").value;

  if (!fecha || !horario) {
    alert("Selecciona una fecha y horario 💐");
    return;
  }

  const prePedido = {
    metodo: tipo,
    entrega: datosEntrega,
    fecha,
    horario,
    subtotal: document.getElementById("chk-subtotal").textContent,
    delivery: document.getElementById("chk-delivery").textContent,
    total: document.getElementById("chk-total").textContent,
    carrito: getCarrito()
  };

  localStorage.setItem("checkoutPendiente", JSON.stringify(prePedido));

  window.location.href = "pago.html";
}

// ======================================================
// 19. PANEL DESPACHADOR
// ======================================================
function inicializarDespacho() {
  if (getPaginaActual() !== "despacho") return;

  const sesion = getSesion();
  if (!sesion || sesion.rol !== "despachador") {
    alert("Acceso restringido. Solo para despachadores.");
    window.location.href = "login.html";
    return;
  }

  document.querySelectorAll(".chip-despacho").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip-despacho")
        .forEach(c => c.classList.remove("chip-entrega--activo"));

      chip.classList.add("chip-entrega--activo");
      renderDespacho();
    });
  });

  renderDespacho();
}

function getEntregasDespachador() {
  return [
    {
      id: "FV-0001",
      cliente: "Daniela López",
      direccion: "Av. Providencia 1234",
      horario: "10:00 - 14:00",
      estado: "pendiente",
      telefono: "+56 9 1234 5678"
    },
    {
      id: "FV-0002",
      cliente: "Camila Torres",
      direccion: "Las Lomas 876",
      horario: "14:00 - 18:00",
      estado: "entregado",
      telefono: "+56 9 8765 4321"
    },
    {
      id: "FV-0003",
      cliente: "Alejandro Pérez",
      direccion: "Los Cerezos 222",
      horario: "18:00 - 21:00",
      estado: "pendiente",
      telefono: "+56 9 5555 0000"
    }
  ];
}

function renderDespacho() {
  const lista = document.getElementById("despacho-lista");
  const filtro = document.querySelector(".chip-despacho.chip-entrega--activo")?.dataset.estado;

  let entregas = getEntregasDespachador();

  if (filtro === "pendiente") entregas = entregas.filter(e => e.estado === "pendiente");
  if (filtro === "entregado") entregas = entregas.filter(e => e.estado === "entregado");

  lista.innerHTML = "";

  entregas.forEach(e => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${e.id}</td>
      <td>${e.cliente}</td>
      <td>${e.direccion}</td>
      <td>${e.horario}</td>
      <td>${e.estado === "pendiente" ? "🟡 Pendiente" : "🟢 Entregado"}</td>
      <td>
        ${e.estado === "pendiente" ? `
          <button class="boton-primario btn-entregar" data-id="${e.id}">
            Marcar entregado
          </button>` : "-"}
      </td>
    `;

    lista.appendChild(tr);
  });

  document.querySelectorAll(".btn-entregar").forEach(btn => {
    btn.addEventListener("click", () => marcarEntregado(btn.dataset.id));
  });
}

function marcarEntregado(id) {
  alert(`Pedido ${id} marcado como ENTREGADO 💐`);
  renderDespacho();
}

// ======================================================
// 20. REGISTRO DE USUARIOS
// ======================================================
function getUsuariosRegistrados() {
  return JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];
}

function guardarUsuariosRegistrados(lista) {
  localStorage.setItem("usuariosRegistrados", JSON.stringify(lista));
}

function inicializarRegistro() {
  if (getPaginaActual() !== "register") return;

  document.getElementById("reg-crear").addEventListener("click", () => {
    const nombre = document.getElementById("reg-nombre").value.trim();
    const correo = document.getElementById("reg-correo").value.trim();
    const pass = document.getElementById("reg-pass").value.trim();
    const pass2 = document.getElementById("reg-pass2").value.trim();
    const errorEl = document.getElementById("reg-error");

    errorEl.textContent = "";

    if (!nombre || !correo || !pass || !pass2) {
      errorEl.textContent = "Por favor completa todos los campos.";
      return;
    }

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
    if (!correoValido) {
      errorEl.textContent = "El correo ingresado no es válido.";
      return;
    }

    if (pass.length < 6) {
      errorEl.textContent = "La contraseña debe tener al menos 6 caracteres.";
      return;
    }

    if (pass !== pass2) {
      errorEl.textContent = "Las contraseñas no coinciden.";
      return;
    }

    const usuarios = getUsuariosRegistrados();
    if (usuarios.some(u => u.correo === correo)) {
      errorEl.textContent = "Este correo ya está registrado.";
      return;
    }

    const nuevoUsuario = { correo, password: pass, rol: "cliente", nombre };
    usuarios.push(nuevoUsuario);
    guardarUsuariosRegistrados(usuarios);

    alert("¡Cuenta creada con éxito! Ya puedes iniciar sesión 💐");
    window.location.href = "login.html";
  });
}

// ======================================================
// 21. CARRUSEL DE MIDAS – NOSOTROS
// ======================================================
function inicializarMidasCarrusel() {
  if (getPaginaActual() !== "nosotros") return;

  const track = document.querySelector(".midas-track");
  const slides = document.querySelectorAll(".midas-slide");
  const btnPrev = document.querySelector(".midas-prev");
  const btnNext = document.querySelector(".midas-next");

  if (!track || !slides.length) return;

  let index = 0;

  function actualizar() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  btnNext?.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    actualizar();
  });

  btnPrev?.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    actualizar();
  });

  setInterval(() => {
    index = (index + 1) % slides.length;
    actualizar();
  }, 5000);
}

// ======================================================
// 22. PANEL ADMIN - PRODUCTOS
// ======================================================
const adminProductosContainer = document.getElementById("admin-tabla-productos");
if (adminProductosContainer) cargarProductosAdmin();

function cargarProductosAdmin() {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];

  let html = `
    <table class="admin-table">
      <tr>
        <th>Imagen</th>
        <th>Producto</th>
        <th>Precio</th>
        <th>Etiquetas</th>
        <th>Acciones</th>
      </tr>
  `;

  productos.forEach((p, index) => {
    html += `
      <tr>
        <td><img src="assets/img/${p.imagen}" width="60"></td>
        <td>${p.nombre}</td>
        <td>$${p.precio}</td>
        <td>${p.etiqueta || "-"}</td>
        <td class="admin-actions">
          <button class="admin-edit" onclick="adminEditarProducto(${index})">Editar</button>
          <button class="admin-delete" onclick="adminEliminarProducto(${index})">Eliminar</button>
        </td>
      </tr>
    `;
  });

  html += `</table>`;

  adminProductosContainer.innerHTML = html;
}



function eliminarProducto(i) {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];
  productos.splice(i, 1);
  localStorage.setItem("productos", JSON.stringify(productos));
  cargarProductosAdmin();
}

function editarProducto(i) {
  alert("Pantalla de edición en construcción 🌸");
}

// ======================================================
// 23. PAGOS
// ======================================================

function inicializarPago() {
  if (getPaginaActual() !== "pago") return;

  const data = JSON.parse(localStorage.getItem("checkoutPendiente") || "null");
  if (!data) {
    alert("No hay pedido pendiente.");
    window.location.href = "checkout.html";
    return;
  }

  document.getElementById("pg-subtotal").textContent = data.subtotal;
  document.getElementById("pg-delivery").textContent = data.delivery;
  document.getElementById("pg-total").textContent = data.total;

  document.getElementById("pg-pagar").addEventListener("click", procesarPago);
}

document.addEventListener("DOMContentLoaded", inicializarPago);

function procesarPago() {
  const num = document.getElementById("pg-numero").value.trim();
  const nom = document.getElementById("pg-nombre").value.trim();
  const exp = document.getElementById("pg-exp").value.trim();
  const cvv = document.getElementById("pg-cvv").value.trim();

  // Validación número tarjeta
  if (num.length !== 16 || !/^\d+$/.test(num)) {
    alert("Número de tarjeta inválido");
    return;
  }

  // Validación nombre titular
  if (!nom) {
    alert("Ingresa el nombre del titular");
    return;
  }

  // ⭐⭐ VALIDACIÓN DEL FORMATO MM/AA — AQUÍ VA ⭐⭐
  if (!/^\d{2}\/\d{2}$/.test(exp)) {
    alert("Fecha de expiración inválida. Usa formato MM/AA");
    return;
  }

  // Validación CVV
  if (cvv.length !== 3 || !/^\d+$/.test(cvv)) {
    alert("CVV inválido");
    return;
  }

  // Resultado del pago (simulado)
  const aprobado = Math.random() > 0.1;

  if (aprobado) {
    window.location.href = "pago-exitoso.html";
  } else {
    window.location.href = "pago-error.html";
  }
}

function inicializarPagoExitoso() {
  if (getPaginaActual() !== "pago-exitoso") return;

  const pre = JSON.parse(localStorage.getItem("checkoutPendiente") || "null");
  if (!pre) return;

  const numero = "BL-" + Math.floor(Math.random() * 90000 + 10000);

  document.getElementById("bx-numero").textContent = numero;
  document.getElementById("bx-total").textContent = pre.total;
  document.getElementById("bx-fecha").textContent = new Date().toLocaleDateString("es-CL");

    let pedidosReales = JSON.parse(localStorage.getItem("pedidos")) || [];

      pedidosReales.push({
        id: numero,
        numero: numero,
        fecha: new Date().toISOString().slice(0, 10),
        estado: "Recibido",
        total: Number(pre.total.replace(/[^\d]/g, "")),
        imagen: pre.carrito[0].imagen,
        resumen: `${pre.carrito.length} producto(s)`,
        direccion: pre.entrega?.direccion || "-",
        codigoPostal: pre.entrega?.codigoPostal || "-",
        contacto: pre.entrega?.telefono || "-",
        metodoEntrega: pre.metodo,
        fechaEntrega: pre.fecha,
        horario: pre.horario,
        productos: pre.carrito.map(p => ({
          nombre: p.titulo,
          cantidad: 1,
          precioUnitario: Number(p.precio.replace(/[^\d]/g, "")),
        }))
      });

    localStorage.setItem("pedidos", JSON.stringify(pedidosReales));

    localStorage.removeItem("checkoutPendiente");
    localStorage.removeItem("carrito");

  guardarPedidos(pedidos);

  localStorage.removeItem("checkoutPendiente");
  localStorage.removeItem("carrito");
}

document.addEventListener("DOMContentLoaded", inicializarPagoExitoso);

function inicializarPago() {
  if (getPaginaActual() !== "pago") return;

  const data = JSON.parse(localStorage.getItem("checkoutPendiente") || "null");
  if (!data) {
    alert("No hay pedido pendiente.");
    window.location.href = "checkout.html";
    return;
  }

  document.getElementById("pg-subtotal").textContent = data.subtotal;
  document.getElementById("pg-delivery").textContent = data.delivery;
  document.getElementById("pg-total").textContent = data.total;

  document.getElementById("pg-pagar").addEventListener("click", procesarPago);
}
document.addEventListener("DOMContentLoaded", inicializarPago);

function procesarPago() {
  const num = document.getElementById("pg-numero").value.trim();
  const nom = document.getElementById("pg-nombre").value.trim();
  const exp = document.getElementById("pg-exp").value.trim();
  const cvv = document.getElementById("pg-cvv").value.trim();

  if (num.length !== 16 || !/^\d+$/.test(num)) {
    alert("Número de tarjeta inválido");
    return;
  }
  if (!nom) {
    alert("Ingresa el nombre del titular");
    return;
  }
  if (!exp) {
    alert("Selecciona fecha de expiración");
    return;
  }
  if (cvv.length !== 3 || !/^\d+$/.test(cvv)) {
    alert("CVV inválido");
    return;
  }

  const aprobado = Math.random() > 0.1;

  if (aprobado) {
    window.location.href = "pago-exitoso.html";
  } else {
    window.location.href = "pago-error.html";
  }
}
function inicializarPagoExitoso() {
  if (getPaginaActual() !== "pago-exitoso") return;

  const pre = JSON.parse(localStorage.getItem("checkoutPendiente") || "null");
  if (!pre) return;

  const numero = "FV-" + Math.floor(Math.random() * 90000 + 10000);

  document.getElementById("bx-numero").textContent = numero;
  document.getElementById("bx-total").textContent = pre.total;
  document.getElementById("bx-fecha").textContent = new Date().toLocaleDateString("es-CL");

  const pedidos = getPedidos();

  pedidos.push({
    id: numero,
    numero: numero,
    fecha: new Date().toISOString().slice(0, 10),
    estado: "Recibido",
    total: Number(pre.total.replace(/[^\d]/g, "")),
    imagen: pre.carrito[0].imagen,
    resumen: `${pre.carrito.length} producto(s)`,
    direccion: pre.entrega?.direccion || "-",
    codigoPostal: pre.entrega?.codigoPostal || "-",
    contacto: pre.entrega?.telefono || "-",
    metodoEntrega: pre.metodo,
    fechaEntrega: pre.fecha,
    horario: pre.horario,
    productos: pre.carrito.map(p => ({
      nombre: p.titulo,
      cantidad: 1,
      precioUnitario: Number(p.precio.replace(/[^\d]/g, ""))
    }))
  });

  guardarPedidos(pedidos);

  localStorage.removeItem("checkoutPendiente");
  localStorage.removeItem("carrito");
}

document.addEventListener("DOMContentLoaded", inicializarPagoExitoso);
// ======================================
// BOTÓN "PROCEDER AL PAGO" EN CARRITO
// ======================================
document.addEventListener("DOMContentLoaded", () => {
  if (getPaginaActual() === "carrito") {
    const btnCheckout = document.getElementById("carrito-proceder");

    if (btnCheckout) {
      btnCheckout.addEventListener("click", () => {
        if (getCarrito().length === 0) {
          alert("Tu carrito está vacío 💐");
          return;
        }
        window.location.href = "checkout.html";
      });
    }
  }
});
// ======================================
// CHECKOUT – MOSTRAR PRODUCTOS EN RESUMEN
// ======================================
function cargarProductosCheckout() {
  if (getPaginaActual() !== "checkout") return;

  const lista = document.getElementById("chk-lista-productos");
  if (!lista) return;

  const carrito = getCarrito();
  lista.innerHTML = "";

  carrito.forEach(p => {
    const item = document.createElement("div");
    item.classList.add("chk-item");

    item.innerHTML = `
      <div class="chk-item-contenido">
        <img src="${p.imagen}" alt="${p.titulo}">
        <div>
          <strong>${p.titulo}</strong>
          <p>${p.precio}</p>
        </div>
      </div>
    `;

    lista.appendChild(item);
  });
}

document.addEventListener("DOMContentLoaded", cargarProductosCheckout);
document.addEventListener("DOMContentLoaded", () => {
  if (getPaginaActual() === "checkout") {
    const btn = document.getElementById("chk-confirmar");
    if (btn) btn.addEventListener("click", confirmarCheckout);
  }
});
// ======================================
// FORMATO AUTOMÁTICO MM/AA PARA TARJETA
// ======================================
function inicializarFormatoExpiracion() {
  if (getPaginaActual() !== "pago") return;

  const expInput = document.getElementById("pg-exp");

  expInput.addEventListener("input", function () {
    let val = expInput.value.replace(/\D/g, ""); // solo números

    if (val.length >= 3) {
      val = val.slice(0, 2) + "/" + val.slice(2, 4);
    }

    expInput.value = val.slice(0, 5);
  });
}

document.addEventListener("DOMContentLoaded", inicializarFormatoExpiracion);
// =============================
// MÉTODOS DE PAGO (LÓGICA)
// =============================
document.addEventListener("DOMContentLoaded", () => {
  if (getPaginaActual() !== "pago") return;

  const cards = document.querySelectorAll(".pago-metodo-card");

  const formTarjeta = document.getElementById("form-tarjeta");
  const formFlow = document.getElementById("form-flow");
  const formTransfer = document.getElementById("form-transferencia");

  // Ocultar todos
  function ocultarTodo() {
    formTarjeta.style.display = "none";
    formFlow.style.display = "none";
    formTransfer.style.display = "none";
  }

  // Listener tarjetas
  cards.forEach(card => {
    card.addEventListener("click", () => {

      cards.forEach(c => c.classList.remove("metodo-activo"));
      card.classList.add("metodo-activo");

      const metodo = card.dataset.metodo;

      ocultarTodo();

      if (metodo === "tarjeta") formTarjeta.style.display = "block";
      if (metodo === "flow")    formFlow.style.display = "block";
      if (metodo === "transferencia") formTransfer.style.display = "block";

      localStorage.setItem("pagoMetodo", metodo);
    });
  });
});
// 🔹 Flow
document.addEventListener("DOMContentLoaded", () => {
  if (getPaginaActual() !== "pago") return;

  const btnFlow = document.getElementById("pg-flow");
  if (!btnFlow) return;

  btnFlow.addEventListener("click", () => {
    alert("Simulando redirección a Flow...");
    window.location.href = "pago-exitoso.html";
  });
});

// 🔹 Transferencia bancaria
document.addEventListener("DOMContentLoaded", () => {
  if (getPaginaActual() !== "pago") return;

  const btnTrans = document.getElementById("pg-transfer");
  if (!btnTrans) return;

  btnTrans.addEventListener("click", () => {
    const comprobante = document.getElementById("pg-comprobante").value.trim();
    if (!comprobante) {
      alert("Ingresa el número de comprobante");
      return;
    }

    window.location.href = "pago-exitoso.html";
  });
});
// =============================
// ADMIN DASHBOARD
// =============================
function inicializarAdminDashboard() {
  if (!document.querySelector(".admin-cards")) return;

  // Datos dummy por ahora
  const productos = getProductos();
  const pedidos = getPedidos();
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  document.getElementById("totalProductos").textContent = productos.length || "0";
  document.getElementById("totalPedidos").textContent = pedidos.length || "0";

  const pendientes = pedidos.filter(p => p.estado === "pendiente").length;
  document.getElementById("pedidosPendientes").textContent = pendientes || "0";

  document.getElementById("totalUsuarios").textContent = usuarios.length || "0";

  // Actividad dummy
  const lista = document.getElementById("actividadLista");
  if (lista) {
    lista.innerHTML = `
      <li>📦 Nuevo pedido recibido</li>
      <li>🌸 Producto actualizado</li>
      <li>👤 Nuevo usuario registrado</li>
    `;
  }
}
function inicializarAdminProductos() {
  const tabla = document.getElementById("tablaProductos");
  if (!tabla) return;

  const productos = getProductos();
  mostrarProductosEnTabla(productos);

  // Abrir modal agregar
  document.getElementById("btnAgregarProducto").onclick = () => {
    abrirModalProducto();
  };

  document.getElementById("cerrarModal").onclick = cerrarModalProducto;

  document.getElementById("guardarProducto").onclick = guardarProductoDesdeModal;
}
function mostrarProductosEnTabla(productos) {
  const lista = document.getElementById("listaProductos");
  lista.innerHTML = "";

  productos.forEach((p, i) => {
    lista.innerHTML += `
      <tr>
        <td><img src="assets/img/${p.imagen}" /></td>
        <td>${p.nombre}</td>
        <td>${formatearPesos(p.precio)}</td>
        <td>${p.categoria}</td>
        <td>
          <button class="btn-editar" onclick="editarProducto(${i})">Editar</button>
          <button class="btn-eliminar" onclick="eliminarProducto(${i})">Eliminar</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("totalProductosAdmin").textContent = productos.length;
}
function abrirModalProducto(indice = null) {
  const modal = document.getElementById("modalProducto");
  modal.classList.add("activo");

  if (indice !== null) {
    const p = getProductos()[indice];
    document.getElementById("tituloModal").textContent = "Editar producto";
    document.getElementById("prodNombre").value = p.nombre;
    document.getElementById("prodPrecio").value = p.precio;
    document.getElementById("prodCategoria").value = p.categoria;
    document.getElementById("prodImagen").value = p.imagen;
    modal.dataset.indice = indice;
  } else {
    document.getElementById("tituloModal").textContent = "Agregar producto";
    modal.dataset.indice = "";
  }
}

function cerrarModalProducto() {
  document.getElementById("modalProducto").classList.remove("activo");
}
function guardarProductoDesdeModal() {
  const nombre = document.getElementById("prodNombre").value;
  const precio = document.getElementById("prodPrecio").value;
  const categoria = document.getElementById("prodCategoria").value;
  const imagen = document.getElementById("prodImagen").value;

  const productos = getProductos();
  const indice = document.getElementById("modalProducto").dataset.indice;

  if (indice === "") {
    productos.push({ nombre, precio, categoria, imagen });
  } else {
    productos[indice] = { nombre, precio, categoria, imagen };
  }

  guardarProductos(productos);
  mostrarProductosEnTabla(productos);
  cerrarModalProducto();
}
function eliminarProducto(i) {
  const productos = getProductos();
  productos.splice(i, 1);
  guardarProductos(productos);
  mostrarProductosEnTabla(productos);
}
function inicializarAdminProductos() {
  const tabla = document.getElementById("tablaProductos");
  if (!tabla) return;

  const productos = getProductos();
  mostrarProductosEnTabla(productos);

  document.getElementById("btnAgregarProducto").onclick = () => abrirModalProducto();

  // Botones del panel lateral
  document.getElementById("btnEditarProducto").onclick = editarSeleccionado;
  document.getElementById("btnEliminarProducto").onclick = eliminarSeleccionado;

  document.getElementById("cerrarModal").onclick = cerrarModalProducto;
  document.getElementById("guardarProducto").onclick = guardarProductoDesdeModal;
}
function mostrarProductosEnTabla(productos) {
  const lista = document.getElementById("listaProductos");
  lista.innerHTML = "";

  productos.forEach((p, i) => {
    lista.innerHTML += `
      <tr onclick="seleccionarFila(${i})">
        <td><input type="radio" name="selectProd" /></td>
        <td><img src="assets/img/${p.imagen}" /></td>
        <td>${p.nombre}</td>
        <td>${formatearPesos(p.precio)}</td>
        <td>${p.categoria}</td>
      </tr>
    `;
  });

  document.getElementById("totalProductosAdmin").textContent = productos.length;
}
let indiceSeleccionado = null;

function seleccionarFila(i) {
  indiceSeleccionado = i;

  const filas = document.querySelectorAll("#listaProductos tr");
  filas.forEach(f => f.classList.remove("fila-seleccionada"));
  filas[i].classList.add("fila-seleccionada");

  // Activar botones
  document.getElementById("btnEditarProducto").disabled = false;
  document.getElementById("btnEliminarProducto").disabled = false;

  document.getElementById("btnEditarProducto").classList.remove("bloqueado");
  document.getElementById("btnEliminarProducto").classList.remove("bloqueado");

  document.getElementById("mensajeSeleccion").textContent = "";
}
function editarSeleccionado() {
  if (indiceSeleccionado === null) return;

  abrirModalProducto(indiceSeleccionado);
}
function eliminarSeleccionado() {
  if (indiceSeleccionado === null) return;

  const productos = getProductos();
  productos.splice(indiceSeleccionado, 1);

  guardarProductos(productos);
  mostrarProductosEnTabla(productos);

  indiceSeleccionado = null;

  // Desactivar botones
  document.getElementById("btnEditarProducto").disabled = true;
  document.getElementById("btnEliminarProducto").disabled = true;

  document.getElementById("btnEditarProducto").classList.add("bloqueado");
  document.getElementById("btnEliminarProducto").classList.add("bloqueado");

  document.getElementById("mensajeSeleccion").textContent = "Selecciona un producto primero";
}
function inicializarAdminPedidos() {
  const tabla = document.getElementById("tablaPedidos");
  if (!tabla) return;

  const pedidos = getPedidos(); // dummy por ahora
  mostrarPedidosEnTabla(pedidos);

  // Botones del panel lateral
  document.getElementById("btnCambiarEstado").onclick = cambiarEstadoSeleccionado;
  document.getElementById("btnVerDetalle").onclick = verDetalleSeleccionado;
  document.getElementById("btnEliminarPedido").onclick = eliminarPedidoSeleccionado;

  document.getElementById("cerrarDetalle").onclick = cerrarDetallePedido;
}
let pedidoSeleccionado = null;

function seleccionarPedido(i) {
  pedidoSeleccionado = i;

  const filas = document.querySelectorAll("#listaPedidos tr");
  filas.forEach(f => f.classList.remove("fila-seleccionada"));
  filas[i].classList.add("fila-seleccionada");

  document.getElementById("btnCambiarEstado").disabled = false;
  document.getElementById("btnVerDetalle").disabled = false;
  document.getElementById("btnEliminarPedido").disabled = false;

  document.getElementById("btnCambiarEstado").classList.remove("bloqueado");
  document.getElementById("btnVerDetalle").classList.remove("bloqueado");
  document.getElementById("btnEliminarPedido").classList.remove("bloqueado");

  document.getElementById("mensajeSeleccionPedido").textContent = "";
}
function cambiarEstadoSeleccionado() {
  const pedidos = getPedidos();
  const p = pedidos[pedidoSeleccionado];

  const estados = ["pendiente", "preparación", "enviado", "completado"];
  let idx = estados.indexOf(p.estado);
  idx = (idx + 1) % estados.length;

  p.estado = estados[idx];

  guardarPedidos(pedidos);
  mostrarPedidosEnTabla(pedidos);
}
function verDetalleSeleccionado() {
  const pedidos = getPedidos();
  const p = pedidos[pedidoSeleccionado];

  const cont = document.getElementById("contenidoDetallePedido");
  cont.innerHTML = `
    <p><strong>ID pedido:</strong> ${p.id}</p>
    <p><strong>Cliente:</strong> ${p.cliente}</p>
    <p><strong>Total:</strong> ${formatearPesos(p.total)}</p>
    <p><strong>Estado:</strong> ${p.estado}</p>
    <p><strong>Fecha:</strong> ${p.fecha}</p>
  `;

  document.getElementById("modalDetallePedido").classList.add("activo");
}
function cerrarDetallePedido() {
  document.getElementById("modalDetallePedido").classList.remove("activo");
}
function eliminarPedidoSeleccionado() {
  const pedidos = getPedidos();
  pedidos.splice(pedidoSeleccionado, 1);

  guardarPedidos(pedidos);
  mostrarPedidosEnTabla(pedidos);

  pedidoSeleccionado = null;

  document.getElementById("btnCambiarEstado").disabled = true;
  document.getElementById("btnVerDetalle").disabled = true;
  document.getElementById("btnEliminarPedido").disabled = true;

  document
    .getElementById("btnCambiarEstado")
    .classList.add("bloqueado");
  document
    .getElementById("btnVerDetalle")
    .classList.add("bloqueado");
  document
    .getElementById("btnEliminarPedido")
    .classList.add("bloqueado");

  document.getElementById("mensajeSeleccionPedido").textContent =
    "Selecciona un pedido primero";
}
function inicializarAdminUsuarios() {
  const tabla = document.getElementById("tablaUsuarios");
  if (!tabla) return;

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  mostrarUsuariosEnTabla(usuarios);

  // Botones del panel lateral
  document.getElementById("btnEditarUsuario").onclick = editarUsuarioSeleccionado;
  document.getElementById("btnEliminarUsuario").onclick = eliminarUsuarioSeleccionado;

  // Modal
  document.getElementById("guardarUsuario").onclick = guardarUsuarioDesdeModal;
  document.getElementById("cerrarUsuario").onclick = cerrarModalUsuario;
}
function mostrarUsuariosEnTabla(usuarios) {
  const lista = document.getElementById("listaUsuarios");
  lista.innerHTML = "";

  usuarios.forEach((u, i) => {
    lista.innerHTML += `
      <tr onclick="seleccionarUsuario(${i})">
        <td><input type="radio" name="selectUsuario"></td>
        <td>${u.nombre}</td>
        <td>${u.correo}</td>
        <td>${u.rol}</td>
      </tr>
    `;
  });

  document.getElementById("totalUsuariosAdmin").textContent = usuarios.length;
}
let usuarioSeleccionado = null;

function seleccionarUsuario(i) {
  usuarioSeleccionado = i;

  const filas = document.querySelectorAll("#listaUsuarios tr");
  filas.forEach(f => f.classList.remove("fila-seleccionada"));
  filas[i].classList.add("fila-seleccionada");

  document.getElementById("btnEditarUsuario").disabled = false;
  document.getElementById("btnEliminarUsuario").disabled = false;

  document.getElementById("btnEditarUsuario").classList.remove("bloqueado");
  document.getElementById("btnEliminarUsuario").classList.remove("bloqueado");

  document.getElementById("mensajeSeleccionUsuario").textContent = "";
}
function editarUsuarioSeleccionado() {
  if (usuarioSeleccionado === null) return;

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const u = usuarios[usuarioSeleccionado];

  document.getElementById("userNombre").value = u.nombre;
  document.getElementById("userCorreo").value = u.correo;
  document.getElementById("userRol").value = u.rol;

  document.getElementById("modalUsuario").classList.add("activo");
}
function guardarUsuarioDesdeModal() {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  usuarios[usuarioSeleccionado].nombre = document.getElementById("userNombre").value;
  usuarios[usuarioSeleccionado].correo = document.getElementById("userCorreo").value;
  usuarios[usuarioSeleccionado].rol = document.getElementById("userRol").value;

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  mostrarUsuariosEnTabla(usuarios);
  cerrarModalUsuario();
}
function cerrarModalUsuario() {
  document.getElementById("modalUsuario").classList.remove("activo");
}
function eliminarUsuarioSeleccionado() {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuarios.splice(usuarioSeleccionado, 1);

  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  mostrarUsuariosEnTabla(usuarios);

  usuarioSeleccionado = null;

  document.getElementById("btnEditarUsuario").disabled = true;
  document.getElementById("btnEliminarUsuario").disabled = true;

  document.getElementById("btnEditarUsuario").classList.add("bloqueado");
  document.getElementById("btnEliminarUsuario").classList.add("bloqueado");

  document.getElementById("mensajeSeleccionUsuario").textContent =
    "Selecciona un usuario primero";
}
// ==========================================================
//  INICIALIZACIÓN GLOBAL AL CARGAR LA PÁGINA
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
  console.log("💛 Flor y Vida cargó correctamente");

  // HEADER Y FOOTER
  cargarFragmento("header.html", "header", inicializarHeader);
  cargarFragmento("footer.html", "footer");

  // SECCIONES GENERALES DEL SITIO
  inicializarCarrito();
  inicializarDetalleProducto();
  inicializarMisPedidos();
  inicializarDetallePedido();
  inicializarSuscripcion();
  inicializarPanelSuscripcion();
  inicializarCheckout();
  inicializarDespacho();
  inicializarRegistro();
  inicializarMidasCarrusel();

  // PANEL ADMIN COMPLETO
  inicializarAdminDashboard();
  inicializarAdminProductos();
  inicializarAdminPedidos();
  inicializarAdminUsuarios();
});
