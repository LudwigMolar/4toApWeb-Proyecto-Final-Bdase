(() => {
  const abrir = document.getElementById('rec-punto-abrir');
  const formulario = document.getElementById('rec-punto-formulario');

  abrir?.addEventListener('click', () => {
    formulario.hidden = false;
    abrir.hidden = true;
    abrir.setAttribute('aria-expanded', 'true');
    formulario.querySelector('input[name="titulo"]').focus();
  });
})();
