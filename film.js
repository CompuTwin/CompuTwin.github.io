(() => {
  const link = document.querySelector('.film-link');
  const dialog = document.querySelector('#film');
  if (!dialog.showModal) return;
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.append(dialog.querySelector('template').content.cloneNode(true));
    dialog.showModal();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => dialog.querySelector('iframe,video')?.remove());
})();
