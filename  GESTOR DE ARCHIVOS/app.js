const inputTarea = document.getElementById("inputTarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

const renderTareas = () => {
    // 1. Limpiar la lista antes de volver a dibujar
    listaTareas.innerHTML = "";

    tareas.forEach(({ id, texto, completada }) => {
        const li = document.createElement("li");
        li.textContent = texto;
        
        if (completada) {
            li.style.textDecoration = "line-through";
            li.classList.add("completed");
        }

        // Marcar como completada (Corregido el nombre de la función)
        li.addEventListener("click", () => ToggleTareas(id));

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "btnEliminar"; // Para que tome tus estilos CSS
        btnEliminar.addEventListener("click", (e) => {
            e.stopPropagation();
            eliminarTarea(id);
        });

        li.appendChild(btnEliminar);
        listaTareas.appendChild(li);
    });
};

const guardarTareas = () => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
};

const agregarTareas = () => {
    const texto = inputTarea.value.trim(); // Corregido .value
    if (!texto) return;

    const nuevaTarea = {
        id: Date.now(),
        texto,
        completada: false
    };
    tareas.push(nuevaTarea);
    guardarTareas();
    renderTareas();
    inputTarea.value = "";
};

const eliminarTarea = (id) => {
    tareas = tareas.filter(tarea => tarea.id !== id);
    guardarTareas();
    renderTareas();
};

const ToggleTareas = (id) => {
    tareas = tareas.map(t => t.id === id ? { ...t, completada: !t.completada } : t);
    guardarTareas();
    renderTareas();
};

// Event Listeners (Corregido comillas)
btnAgregar.addEventListener("click", agregarTareas);

// Renderizar al cargar
renderTareas();