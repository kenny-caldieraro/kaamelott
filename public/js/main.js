const API_URL = '/api/v1/';

const app = {
  audio: new Audio(),
  // Bouton dont le son est en cours
  source: null,
  bar: null,

  init() {
    app.audio.preload = 'none';
    app.bindSounds();
    app.bindShare();
    app.bindMenu();
    if (document.getElementById('table')) app.bindTable();
    if (document.getElementById('soundGrid')) app.bindLibrary();
    if (document.getElementById('consoleOutput')) app.bindApiConsole();
  },

  async fetchJSON(endpoint) {
    const response = await fetch(endpoint, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  },

  toast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.append(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(app.toastTimer);
    app.toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  },

  normalize: (text) => text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim(),

  // Les liens vers une section de la page en cours ne rechargent rien : on ferme le menu
  bindMenu() {
    const menu = document.getElementById('menu');
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
    });
  },

  /* ---------- Partage ---------- */

  async copy(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      app.toast(message);
    } catch (error) {
      app.toast('Copie impossible');
    }
  },

  bindShare() {
    document.addEventListener('click', async (event) => {
      const copy = event.target.closest('[data-copy]');
      if (copy) {
        app.copy(copy.dataset.copy.trim(), 'Texte copié !');
        return;
      }
      const link = event.target.closest('a[data-share]');
      // Ctrl/Cmd + clic : on laisse le lien s'ouvrir normalement
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      // Le menu de partage du système sur mobile, la copie du lien ailleurs
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        try {
          await navigator.share({ text: link.dataset.share, url: link.href });
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
      app.copy(link.href, 'Lien copié !');
    });
  },

  /* ---------- Table ronde ---------- */

  bindTable() {
    const table = document.getElementById('table');
    const quote = document.getElementById('tableQuote');
    const name = document.getElementById('tableName');
    const share = document.getElementById('tableShare');
    const blazon = document.getElementById('tableBlazon');
    let request = 0;

    const resize = () => {
      const { length } = quote.textContent;
      quote.classList.toggle('is-short', length < 32);
      quote.classList.toggle('is-long', length > 85);
    };
    resize();

    const speak = async (slug) => {
      request += 1;
      const current = request;
      try {
        const data = await app.fetchJSON(`/table/${slug}?sauf=${table.dataset.quote}`);
        // Un autre blason a été touché entre-temps
        if (current !== request) return;
        table.dataset.quote = data.id;
        quote.textContent = data.text;
        name.textContent = data.name;
        blazon.textContent = `${data.name} porte ${data.blazon}.`;
        share.href = `/citation/${data.id}`;
        share.dataset.share = `« ${data.text} »`;
        table.querySelectorAll('.seat').forEach((seat) => {
          seat.classList.toggle('is-active', seat.dataset.seat === data.slug);
        });
        resize();
      } catch (error) {
        if (current === request) app.toast('Impossible de récupérer une réplique');
      }
    };

    table.addEventListener('click', (event) => {
      const seat = event.target.closest('.seat');
      if (!seat || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      speak(seat.dataset.seat);
    });
    document.getElementById('tableRandom').addEventListener('click', () => speak('hasard'));
  },

  /* ---------- Lecteur ---------- */

  createBar() {
    const bar = document.createElement('div');
    bar.className = 'player-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Lecteur');
    bar.innerHTML = `
      <div class="player-progress" aria-hidden="true"><span></span></div>
      <div class="player-inner container">
        <button class="player-toggle" type="button"><span class="sound-icon" aria-hidden="true"></span></button>
        <p class="player-title" aria-live="polite"></p>
        <a class="player-download" download>Télécharger</a>
        <a class="player-share">Partager</a>
      </div>`;
    document.body.append(bar);

    const progress = bar.querySelector('.player-progress span');
    bar.querySelector('.player-toggle').addEventListener('click', () => app.toggle());
    app.audio.addEventListener('timeupdate', () => {
      const { currentTime, duration } = app.audio;
      if (duration) progress.style.width = `${(currentTime / duration) * 100}%`;
    });
    app.audio.addEventListener('ended', () => { progress.style.width = '0'; });
    app.audio.addEventListener('play', () => app.setPlaying(true));
    app.audio.addEventListener('pause', () => app.setPlaying(false));
    app.audio.addEventListener('ended', () => app.setPlaying(false));
    app.bar = bar;
  },

  toggle() {
    if (app.audio.paused) app.start();
    else app.audio.pause();
  },

  start() {
    app.audio.play().catch((error) => {
      // AbortError : un autre son a pris la place, rien d'anormal
      if (error.name !== 'AbortError') app.toast('Lecture impossible');
    });
  },

  play({ src, title, slug }, source = null) {
    if (!app.bar) app.createBar();
    app.setPlaying(false);
    app.source = source;
    app.audio.src = src;
    app.start();

    app.bar.querySelector('.player-title').textContent = title;
    app.bar.querySelector('.player-download').href = src;
    const share = app.bar.querySelector('.player-share');
    share.href = `/son/${slug}`;
    share.dataset.share = title;
  },

  setPlaying(isPlaying) {
    if (app.bar) {
      app.bar.classList.toggle('is-playing', isPlaying);
      app.bar.querySelector('.player-toggle')
        .setAttribute('aria-label', isPlaying ? 'Mettre en pause' : 'Lire la réplique');
    }
    if (app.source) {
      app.source.classList.toggle('is-playing', isPlaying);
      const item = app.source.closest('#soundGrid li');
      if (item) item.classList.toggle('is-playing', isPlaying);
    }
  },

  bindSounds() {
    document.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-src]');
      // Le buzzer en cours de réglage intercepte le clic
      if (!button || event.defaultPrevented) return;
      const isPad = button.classList.contains('pad');
      if (button === app.source && !isPad) app.toggle();
      else app.play(button.dataset, button);
    });
  },

  /* ---------- Sonothèque ---------- */

  bindLibrary() {
    const grid = document.getElementById('soundGrid');
    const search = document.getElementById('soundSearch');
    const count = document.getElementById('soundCount');
    const empty = document.getElementById('soundEmpty');
    const items = [...grid.children];
    const more = document.getElementById('soundMore');
    const random = document.getElementById('getSound');

    random.addEventListener('click', async () => {
      random.disabled = true;
      try {
        const data = await app.fetchJSON(`${API_URL}sound/random`);
        const file = data.path.split('/').pop();
        const button = [...grid.querySelectorAll('.sound-item')]
          .find((item) => item.dataset.src.split('/').pop() === file);
        app.play(button.dataset, button);
      } catch (error) {
        app.toast('Impossible de récupérer un son');
      } finally {
        random.disabled = false;
      }
    });

    if (more) {
      more.addEventListener('click', () => {
        grid.classList.add('is-expanded');
        more.parentElement.remove();
      });
    }

    search.addEventListener('input', () => {
      const words = app.normalize(search.value).split(' ').filter(Boolean);
      let visible = 0;
      items.forEach((item) => {
        const match = words.every((word) => item.dataset.keywords.includes(word));
        item.classList.toggle('is-hidden', !match);
        if (match) visible += 1;
      });
      // Pendant une recherche, on cherche dans toute la sonothèque
      grid.classList.toggle('is-searching', words.length > 0);
      if (more) more.parentElement.classList.toggle('is-hidden', words.length > 0);
      count.textContent = `${visible} son${visible > 1 ? 's' : ''}`;
      empty.classList.toggle('is-hidden', visible > 0);
    });
  },

  /* ---------- Console API ---------- */

  bindApiConsole() {
    const endpointLabel = document.getElementById('consoleEndpoint');
    const output = document.getElementById('consoleOutput');

    document.querySelectorAll('.try').forEach((button) => {
      button.addEventListener('click', async () => {
        const { endpoint } = button.dataset;
        endpointLabel.textContent = `GET ${endpoint}`;
        output.textContent = 'Chargement…';
        try {
          const data = await app.fetchJSON(endpoint);
          output.textContent = JSON.stringify(data, null, 2);
        } catch (error) {
          output.textContent = `Erreur : ${error.message}`;
        }
      });
    });
  },
};

window.kaamelott = app;
app.init();
