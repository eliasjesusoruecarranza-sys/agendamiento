let eventos = JSON.parse(localStorage.getItem("agenda_eventos")) || [];

const form = document.getElementById("form-evento");
const contenedor = document.getElementById("contenedor-eventos");

document.addEventListener("DOMContentLoaded", () => renderizarEventos(eventos));

// 1. Crear / Editar
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const titulo = document.getElementById("titulo").value;
    const fecha = document.getElementById("fecha").value;
    const descripcion = document.getElementById("descripcion").value;
    const editIndex = parseInt(document.getElementById("editIndex").value);

    const nuevoEvento = { titulo, fecha, descripcion };

    if (editIndex === -1) {
        eventos.push(nuevoEvento);
    } else {
        eventos[editIndex] = nuevoEvento;
    }

    guardarYRefrescar();
    limpiarFormulario();
});

// 2. Guardar en LocalStorage
function guardarYRefrescar() {
    localStorage.setItem("agenda_eventos", JSON.stringify(eventos));
    renderizarEventos(eventos);
}

// 3. Mostrar dinámicamente
function renderizarEventos(lista) {
    contenedor.innerHTML = "";
    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No hay eventos registrados.</p>";
        return;
    }

    lista.sort((a, b) => new Date(a.fecha) - new Date(b.fecha)); // Ordenar por fecha

    lista.forEach((ev, index) => {
        contenedor.innerHTML += `
            <div class="evento-item">
                <div class="evento-info">
                    <h4>${ev.titulo}</h4>
                    <small>📅 ${ev.fecha}</small>
                    <p>${ev.descripcion}</p>
                </div>
                <div class="actions no-print">
                    <button onclick="prepararEdicion(${index})" style="background:#f1c40f; border:none; padding:5px; cursor:pointer;">✏️</button>
                    <button onclick="eliminarEvento(${index})" style="background:#e74c3c; border:none; padding:5px; cursor:pointer; color:white;">🗑️</button>
                </div>
            </div>
        `;
    });
}

// 4. Eliminar (Filter)
function eliminarEvento(index) {
    if (confirm("¿Eliminar este evento?")) {
        eventos = eventos.filter((_, i) => i !== index);
        guardarYRefrescar();
    }
}

// 5. Editar (Reutilizar formulario)
function prepararEdicion(index) {
    const ev = eventos[index];
    document.getElementById("titulo").value = ev.titulo;
    document.getElementById("fecha").value = ev.fecha;
    document.getElementById("descripcion").value = ev.descripcion;
    document.getElementById("editIndex").value = index;
    
    document.getElementById("btn-guardar").innerText = "Actualizar Evento";
    document.getElementById("btn-cancelar").classList.remove("hidden");
}

function limpiarFormulario() {
    form.reset();
    document.getElementById("editIndex").value = "-1";
    document.getElementById("btn-guardar").innerText = "Guardar Evento";
    document.getElementById("btn-cancelar").classList.add("hidden");
}

// 6. Filtros por rango de fecha
function aplicarFiltros() {
    const desde = document.getElementById("filtroDesde").value;
    const hasta = document.getElementById("filtroHasta").value;

    if (!desde || !hasta) {
        alert("Por favor selecciona ambas fechas");
        return;
    }

    const filtrados = eventos.filter(ev => {
        return ev.fecha >= desde && ev.fecha <= hasta;
    });

    renderizarEventos(filtrados);
}

function limpiarFiltros() {
    document.getElementById("filtroDesde").value = "";
    document.getElementById("filtroHasta").value = "";
    renderizarEventos(eventos);
}