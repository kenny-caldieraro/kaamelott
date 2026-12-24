(() => {
  const TARGET = 343;
  const SHOUT_DELAY = 2000;
  const PIPS = {
    1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8],
  };
  const YOU = 0;
  const KARADOC = 1;

  const byId = (id) => document.getElementById(id);
  const button = byId('roll');
  const diceBox = byId('dice');
  const dice = [...diceBox.children];
  const sides = [...document.querySelectorAll('.player-side')];
  const scoreLabels = [byId('scoreYou'), byId('scoreKaradoc')];

  let scores;
  let turn;
  let phase; // ready | rolling | shout | waiting | over
  let shout;
  let timer;

  const say = (title, text) => {
    byId('verdictTitle').textContent = title;
    byId('verdictText').textContent = text;
  };

  const showDice = (values) => {
    dice.forEach((die, index) => {
      [...die.children].forEach((pip, position) => {
        pip.classList.toggle('is-on', PIPS[values[index]].includes(position));
      });
    });
    diceBox.setAttribute('aria-label', `Dés : ${values.join(', ')}`);
  };

  const setPhase = (next) => {
    phase = next;
    const labels = {
      ready: 'Lancer les dés',
      rolling: turn === YOU ? 'Ça roule' : 'Karadoc joue',
      waiting: 'Karadoc joue',
      over: 'Rejouer',
      shout: shout && shout.type === 'mou' ? 'Mou ! Ca ! Caillou !' : 'Grelotte ça picote !',
    };
    button.textContent = labels[next];
    // aria-disabled plutôt que disabled : le bouton garde le focus du clavier entre deux tours
    const locked = next === 'rolling' || next === 'waiting';
    button.setAttribute('aria-disabled', locked);
    button.classList.toggle('is-shout', next === 'shout');
    diceBox.classList.toggle('is-rolling', next === 'rolling');
    sides.forEach((side, index) => side.classList.toggle('is-turn', index === turn && next !== 'over'));
  };

  const roll = () => 1 + Math.floor(Math.random() * 6);

  function count(player, points, title) {
    scores[player] += points;
    scoreLabels.forEach((label, index) => { label.textContent = scores[index]; });

    if (scores[player] >= TARGET) {
      if (player === YOU) say('Vous avez gagné !', 'Il réclame une revanche et un saucisson.');
      else say('Karadoc a gagné', 'Il ne sait pas comment, mais il a gagné.');
      setPhase('over');
      return;
    }

    const plural = Math.abs(points) > 1 ? 'points' : 'point';
    const who = player === YOU ? 'Vous' : 'Karadoc';
    const verb = points > 0
      ? (player === YOU ? 'prenez' : 'prend')
      : (player === YOU ? 'perdez' : 'perd');
    let text = `${who} ${verb} ${Math.abs(points)} ${plural}.`;
    if (points === 0) text = player === YOU ? 'Vous ne marquez rien.' : 'Karadoc ne marque rien.';
    say(title, text);

    turn = turn === YOU ? KARADOC : YOU;
    if (turn === YOU) {
      setPhase('ready');
    } else {
      setPhase('waiting');
      timer = setTimeout(throwDice, 1700);
    }
  }

  function settleShout(won) {
    clearTimeout(timer);
    // Chouette velute : le premier à crier gagne. Suite : le dernier perd.
    const winner = won ? YOU : KARADOC;
    const loser = won ? KARADOC : YOU;
    count(shout.type === 'mou' ? winner : loser, shout.points, won ? 'Bien gueulé !' : 'Trop tard !');
  }

  function startShout(type, points, title) {
    shout = { type, points };
    say(title, 'Criez avant Karadoc !');
    setPhase('shout');
    timer = setTimeout(() => settleShout(false), SHOUT_DELAY);
  }

  function judge(values) {
    const [low, middle, high] = [...values].sort((a, b) => a - b);
    const velute = low + middle === high;
    const chouette = low === middle || middle === high;
    const suite = middle === low + 1 && high === middle + 1;

    if (low === high) count(turn, 40 + 10 * low, 'Cul de chouette !');
    else if (velute && chouette) startShout('mou', 2 * high * high, 'Chouette velute !');
    else if (velute) count(turn, 2 * high * high, 'Velute');
    else if (chouette) count(turn, middle * middle, 'Chouette');
    else if (suite) startShout('grelotte', -10, 'Suite !');
    else count(turn, 0, 'Néant');
  }

  function throwDice() {
    setPhase('rolling');
    say('Ça roule…', turn === YOU ? 'Vous secouez la chope.' : 'Karadoc secoue la chope.');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let left = calm ? 1 : 9;
    const tick = () => {
      const values = [roll(), roll(), roll()];
      showDice(values);
      left -= 1;
      if (left > 0) timer = setTimeout(tick, 75);
      else judge(values);
    };
    tick();
  }

  function reset() {
    clearTimeout(timer);
    scores = [0, 0];
    turn = YOU;
    shout = null;
    scoreLabels.forEach((label) => { label.textContent = 0; });
    showDice([5, 5, 5]);
    say('À vous de jeter', 'Karadoc a fini son casse-croûte, il est prêt.');
    setPhase('ready');
  }

  button.addEventListener('click', () => {
    if (phase === 'ready') throwDice();
    else if (phase === 'shout') settleShout(true);
    else if (phase === 'over') reset();
  });

  reset();
})();
