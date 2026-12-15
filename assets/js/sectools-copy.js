(() => {
  document.querySelectorAll('#curl pre > code').forEach((code, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-example';
    button.textContent = 'Copiar comando';
    button.setAttribute('aria-label', 'Copiar comando del ejemplo ' + (i + 1));
    const status = document.createElement('span');
    status.className = 'copy-status';
    status.setAttribute('role', 'status');
    code.parentElement.after(button, status);
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        status.textContent = 'Comando copiado.';
      } catch (_) {
        const selection = window.getSelection();
        if (!selection) { status.textContent = 'Selecciona el comando para copiarlo.'; return; }
        const range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Comando seleccionado. Usa la opción Copiar de tu dispositivo.';
      }
    });
  });
})();
