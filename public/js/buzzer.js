(() => {
  const app = window.kaamelott;
  const STORAGE_KEY = 'kaamelott-buzzer';
  const byId = (id) => document.getElementById(id);
  const library = JSON.parse(byId('library').textContent);
  const bySlug = new Map(library.map((sound) => [sound.slug, sound]));
  const board = byId('pads');
  const pads = [...board.children];
  const edit = byId('padsEdit');
  const share = byId('padsShare');
  const picker = byId('picker');
  const search = byId('pickerSearch');
  const list = byId('pickerList');
  let target = null;

  // Le stockage peut être bloqué (navigation privée) : le lien suffit alors
  const store = {
    read() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      } catch (error) {
        return [];
      }
    },
    write(slugs) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
      } catch (error) { /* rien à faire */ }
    },
  };

  const fill = (pad, { slug, title, path }) => {
    Object.assign(pad.dataset, { slug, title, src: path });
    pad.textContent = title;
  };

  const link = () => `/buzzer?s=${pads.map((pad) => pad.dataset.slug).join(',')}`;
  const updateShare = () => { share.href = link(); };

  const setEditing = (editing) => {
    board.classList.toggle('is-editing', editing);
    edit.setAttribute('aria-pressed', editing);
    edit.textContent = editing ? "C'est bon" : 'Changer les répliques';
    byId('buzzerHelp').textContent = editing
      ? 'Touchez la case à remplacer.'
      : 'Touchez, ou tapez de 1 à 8 au clavier.';
  };

  const filter = () => {
    const words = app.normalize(search.value).split(' ').filter(Boolean);
    let visible = 0;
    [...list.children].forEach((item, index) => {
      const match = words.every((word) => library[index].searchable.includes(word));
      item.hidden = !match;
      if (match) visible += 1;
    });
    byId('pickerEmpty').classList.toggle('is-hidden', visible > 0);
  };

  list.append(...library.map(({ slug, title }) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.slug = slug;
    button.textContent = title;
    item.append(button);
    return item;
  }));

  edit.addEventListener('click', () => setEditing(!board.classList.contains('is-editing')));

  // Avant le lecteur global, qui ignore les clics déjà traités
  board.addEventListener('click', (event) => {
    const pad = event.target.closest('.pad');
    if (!pad || !board.classList.contains('is-editing')) return;
    event.preventDefault();
    target = pad;
    search.value = '';
    filter();
    picker.showModal();
    search.focus();
  });

  search.addEventListener('input', filter);

  list.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    fill(target, bySlug.get(button.dataset.slug));
    const slugs = pads.map((pad) => pad.dataset.slug);
    store.write(slugs);
    window.history.replaceState(null, '', link());
    updateShare();
    picker.close();
    target.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (picker.open || event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
    // event.code : les touches 1 à 8 marchent aussi en AZERTY, sans la majuscule
    const match = event.code.match(/^(?:Digit|Numpad)([1-8])$/);
    if (match) pads[match[1] - 1].click();
  });

  // Sans buzzer dans l'adresse, on reprend le dernier composé sur cet appareil
  if (!new URLSearchParams(window.location.search).has('s')) {
    store.read().slice(0, pads.length).forEach((slug, index) => {
      if (bySlug.has(slug)) fill(pads[index], bySlug.get(slug));
    });
  }
  updateShare();
})();
