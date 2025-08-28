/* function cambiarImagen(thumbnail) {
  const imagenGrande = document.getElementById('imagen-grande');
  imagenGrande.src = thumbnail.src;
} */
  function cambiarImagen(imagen) {
    const grande = document.getElementById('imagen-grande');
    grande.src = imagen.src;
    grande.alt = imagen.alt;
  }
