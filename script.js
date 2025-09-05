

function suscribirse() {
  const correo = document.getElementById("correo").value;
  if (correo === "") {
    alert("Por favor, ingresa un correo electrónico válido.");
  } else {
    alert(`¡Gracias por suscribirte, ${correo}!`);
    document.getElementById("correo").value = "";
  }
}
