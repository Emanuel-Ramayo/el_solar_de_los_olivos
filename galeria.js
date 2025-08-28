
  const imagenFinca = document.getElementById('imagen-finca');

  // Lista de imágenes que se mostrarán
  const imagenes = [
    "images/casona/entrada.jpg",
    "images/casona/IMG-20250427-WA0070.jpg",
    "images/casona/casona.jpg"
  ];

  let indice = 0;

  function cambiarImagen() {
    // Efecto de desvanecimiento
    imagenFinca.style.opacity = 0;

    setTimeout(() => {
      indice = (indice + 1) % imagenes.length;
      imagenFinca.src = imagenes[indice];
      imagenFinca.style.opacity = 1;
    }, 1000); // Tiempo igual a la duración del transition en CSS
  }

  // Cambiar cada 3 segundos
  setInterval(cambiarImagen, 5000);
