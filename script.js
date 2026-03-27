function calcular() {
  const velocidad = parseFloat(document.getElementById("velocidad").value);
  const salida = document.getElementById("salida");

  if (isNaN(velocidad) || velocidad < 0) {
    salida.innerHTML = "<p style='color:red;'>⚠️ Ingresa una velocidad válida.</p>";
    return;
  }

  // Función de consumo
  const consumo = 0.02 * Math.pow(velocidad, 2) - 1.2 * velocidad + 30;

  // Precio promedio gasolina
  const precio = 15073;

  // Costo estimado
  const costo = consumo * precio;

  // Comparación con velocidad óptima
  let mensaje = "";
  if (velocidad === 30) {
    mensaje = "✅ Esta es la velocidad óptima del modelo.";
  } else if (velocidad < 30) {
    mensaje = "ℹ️ Estás por debajo de la velocidad óptima.";
  } else {
    mensaje = "ℹ️ Estás por encima de la velocidad óptima.";
  }

  salida.innerHTML = `
    <p><strong>Velocidad ingresada:</strong> ${velocidad} km/h</p>
    <p><strong>Consumo estimado:</strong> ${consumo.toFixed(2)}</p>
    <p><strong>Costo estimado:</strong> $${costo.toLocaleString("es-CO")}</p>
    <p><strong>Interpretación:</strong> ${mensaje}</p>
  `;
}