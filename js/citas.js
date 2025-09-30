document.addEventListener("DOMContentLoaded", () => {
    const tablaCitas = document.getElementById("tablaCitas");
  
    if (tablaCitas) {
      let citas = JSON.parse(localStorage.getItem("citas")) || [];
  
      if (citas.length === 0) {
        tablaCitas.innerHTML = `<tr><td colspan="5" class="text-center">No hay citas registradas</td></tr>`;
      } else {
        citas.forEach(cita => {
          const fila = `
            <tr>
              <td>${cita.nombre}</td>
              <td>${cita.dni}</td>
              <td>${cita.especialidad}</td>
              <td>${cita.fecha}</td>
              <td>${cita.hora}</td>
            </tr>
          `;
          tablaCitas.innerHTML += fila;
        });
      }
    }
  });
  