document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formReserva");
    const mensaje = document.getElementById("mensajeConfirmacion");
  
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
  
        // Validación de campos
        if (!form.checkValidity()) {
          form.classList.add("was-validated");
          return;
        }
  
        // Obtener datos del formulario
        const nombre = document.getElementById("nombre").value.trim();
        const dni = document.getElementById("dni").value.trim();
        const especialidad = document.getElementById("especialidad").value;
        const fecha = document.getElementById("fecha").value;
        const hora = document.getElementById("hora").value;
  
        // Crear objeto cita
        const nuevaCita = { nombre, dni, especialidad, fecha, hora };
  
        // Guardar en localStorage
        let citas = JSON.parse(localStorage.getItem("citas")) || [];
        citas.push(nuevaCita);
        localStorage.setItem("citas", JSON.stringify(citas));
  
        // Mostrar confirmación
        mensaje.textContent = `✅ Cita reservada para ${nombre} en ${especialidad} el ${fecha} a las ${hora}.`;
        mensaje.classList.remove("d-none");
  
        // Limpiar formulario
        form.reset();
        form.classList.remove("was-validated");
      });
    }
  });
  