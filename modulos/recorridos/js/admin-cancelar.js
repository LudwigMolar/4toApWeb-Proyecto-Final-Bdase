// Compara los campos, incluidos los selectores, antes de salir del formulario.
for (const cancelar of document.querySelectorAll('[data-rec-cancelar]')) {
  const formulario = cancelar.closest('form');
  const campos = () => new URLSearchParams(new FormData(formulario)).toString();
  const iniciales = campos();

  cancelar.addEventListener('click', evento => {
    // Si falló el guardado, la página conserva datos que siguen pendientes.
    const pendientes = cancelar.hasAttribute('data-rec-pendiente') || campos() !== iniciales;
    if (pendientes && !window.confirm('¿Descartar los cambios sin guardar?')) {
      evento.preventDefault();
    }
  });
}
