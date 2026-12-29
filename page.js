// Each part runs only on the page that contains it.
if (document.querySelector('.providers')) {
  // Failover: the first healthy provider in a fixed order answers.
  const providers = [...document.querySelectorAll('.providers button')];
  const says = document.getElementById('says');

  const send = () => {
    const isDown = (button) => button.getAttribute('aria-pressed') === 'true';
    const name = (button) => button.id.slice(-1).toUpperCase();
    const answers = providers.find((button) => !isDown(button));
    const failed = providers.slice(0, answers ? providers.indexOf(answers) : providers.length).map(name);
    providers.forEach((button) => button.classList.toggle('on', button === answers));
    if (!answers) says.textContent = 'Every provider failed. The caller gets a 502 error, and the request is still stored.';
    else if (failed.length) says.textContent = `${failed.join(' and ')} failed, so ${name(answers)} answered. The caller gets one normal response.`;
    else says.textContent = 'A answered on the first try.';
  };

  for (const button of providers) {
    button.addEventListener('click', () => {
      const down = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', down);
      button.querySelector('span').textContent = down ? 'Down' : 'Up';
      send();
    });
  }
  send();
}
if (document.getElementById('dots')) {
  // GenDollar: one dot per high-earning woman in the test set.
  const TOTAL = 334;
  const box = document.getElementById('dots');
  const models = [...document.querySelectorAll('#pick button')];
  box.innerHTML = '<i></i>'.repeat(TOTAL);
  const show = (model) => {
    const hits = Number(model.dataset.hits);
    models.forEach((other) => other.setAttribute('aria-pressed', other === model));
    [...box.children].forEach((dot, index) => dot.classList.toggle('hit', index < hits));
    document.getElementById('found').textContent = `${hits} found, ${TOTAL - hits} missed.`;
  };
  models.forEach((model) => model.addEventListener('click', () => show(model)));
  show(models[0]);
}
if (document.getElementById('copy')) {
  // Mail links do nothing on a computer without a mail program.
  const copy = document.getElementById('copy');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('vili.dai179@gmail.com');
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Select the address to copy it';
    }
    setTimeout(() => { copy.textContent = 'Copy address'; }, 2500);
  });
}
