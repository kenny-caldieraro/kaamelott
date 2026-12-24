(() => {
  const { fetchJSON } = window.kaamelott;
  const byId = (id) => document.getElementById(id);
  const play = byId('quizPlay');
  const end = byId('quizEnd');
  const progress = byId('quizProgress');
  const quote = byId('quizQuote');
  const choices = byId('quizChoices');
  const next = byId('quizNext');

  const VERDICTS = [
    [2, 'Vous confondez la Table ronde avec un guéridon.'],
    [5, 'Niveau écuyer. On vous laissera porter les gamelles.'],
    [7, 'Chevalier confirmé. Vous pouvez vous asseoir.'],
    [Infinity, 'Sans faute. Le Graal, vous ne sauriez pas où il est, des fois ?'],
  ];

  let questions = [];
  let index = 0;
  let right = 0;
  let answered = false;

  const updateProgress = () => {
    progress.textContent = `Question ${index + 1} sur ${questions.length}, ${right} bonne${right > 1 ? 's' : ''} réponse${right > 1 ? 's' : ''}`;
  };

  function answer(chosen) {
    if (answered) return;
    answered = true;
    const question = questions[index];
    if (chosen === question.answer) right += 1;
    [...choices.children].forEach((button) => {
      const { slug } = button.dataset;
      button.setAttribute('aria-disabled', 'true');
      if (slug === question.answer) {
        button.classList.add('is-right');
        button.querySelector('small').textContent = "C'est bien ça";
      } else if (slug === chosen) {
        button.classList.add('is-wrong');
        button.querySelector('small').textContent = 'Raté';
      }
    });
    updateProgress();
    progress.textContent += chosen === question.answer
      ? '. Bien vu !'
      : `. C'était ${question.choices.find((choice) => choice.slug === question.answer).name}.`;
    next.textContent = index === questions.length - 1 ? 'Voir le verdict' : 'Réplique suivante';
    next.hidden = false;
    next.focus({ preventScroll: true });
  }

  function show() {
    answered = false;
    next.hidden = true;
    const question = questions[index];
    quote.textContent = `«\u00a0${question.text}\u00a0»`;
    choices.replaceChildren(...question.choices.map(({ slug, name }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      button.dataset.slug = slug;
      button.innerHTML = `<svg viewBox="0 0 100 120" aria-hidden="true"><use href="#blason-${slug}"></use></svg><span></span><small></small>`;
      button.querySelector('span').textContent = name;
      button.addEventListener('click', () => answer(slug));
      return button;
    }));
    updateProgress();
  }

  function finish() {
    play.hidden = true;
    end.hidden = false;
    progress.textContent = 'Épreuve terminée';
    byId('quizScore').textContent = `${right} / ${questions.length}`;
    byId('quizVerdict').textContent = VERDICTS.find(([max]) => right <= max)[1];
    byId('quizReplay').focus();
  }

  async function start() {
    try {
      questions = await fetchJSON('/qui-a-dit-ca/questions');
      index = 0;
      right = 0;
      end.hidden = true;
      play.hidden = false;
      show();
    } catch (error) {
      progress.textContent = 'Impossible de charger les questions. Rechargez la page pour réessayer.';
    }
  }

  next.addEventListener('click', () => {
    index += 1;
    if (index >= questions.length) {
      finish();
      return;
    }
    show();
    quote.focus({ preventScroll: true });
  });
  byId('quizReplay').addEventListener('click', start);
  start();
})();
