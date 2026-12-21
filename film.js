(() => {
  const dialog = document.querySelector('#film');
  if (!dialog?.showModal) return;

  const heading = dialog.querySelector('#film-title');
  const youtube = dialog.querySelector('a');
  const template = dialog.querySelector('template');

  for (const link of document.querySelectorAll('a[data-film]')) {
    const id = /^https:\/\/youtu\.be\/([\w-]{11})$/.exec(link.href)?.[1];
    if (!id) continue;
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      const player = template.content.querySelector('iframe').cloneNode();
      player.title = heading.textContent = link.dataset.film;
      youtube.href = link.href;
      player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
      dialog.append(player);
      dialog.addEventListener('close', () => {
        player.remove();
        if (!dialog.open) link.focus({ preventScroll: true });
      }, { once: true });
      dialog.showModal();
    });
  }
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
})();
