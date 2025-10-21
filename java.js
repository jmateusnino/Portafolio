// 🔹 Función para desplazarse suavemente a una sección
function scrollToSection(selector) {
  const section = document.querySelector(selector); // Busca por clase
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// 🔹 Función que maneja el envío del formulario
function handleSubmit(event) {
  event.preventDefault(); // Evita que la página se recargue
  const nombre = document.querySelector(".nombre").value.trim();
  const email = document.querySelector(".email").value.trim();
  const mensaje = document.querySelector(".mensaje").value.trim();

  if (!nombre || !email || !mensaje) {
    alert("Por favor completa todos los campos.");
    return;
  }

  alert(`Gracias, ${nombre}! Tu mensaje fue enviado (simulado).`);
  event.target.reset(); // Limpia el formulario
}