const toast = document.getElementById('toast');
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

const liveButton = document.getElementById('liveBtn');
liveButton.addEventListener('click', () => {
  const live = document.body.classList.toggle('is-live');
  document.getElementById('liveLabel').textContent = live ? 'End stream' : 'Go live';
  const status = document.querySelector('.stream-status');
  status.querySelector('strong').textContent = live ? 'You’re live' : 'You’re offline';
  status.querySelector('small').textContent = live ? 'Streaming to your audience' : 'Everything is ready when you are';
  document.querySelector('.on-air-label').innerHTML = `<i></i> ${live ? 'LIVE' : 'PROGRAM'}`;
  notify(live ? 'You’re live! Your stream is on.' : 'Stream ended. Nice work today.');
});

document.getElementById('previewBtn').addEventListener('click', () => notify('Preview is ready — your audience can’t see it yet.'));
document.getElementById('connectBtn').addEventListener('click', () => notify('Connection settings are coming soon.'));
document.getElementById('openShowBtn').addEventListener('click', () => notify('FreeShow is connected and ready to open.'));
document.getElementById('addRundown').addEventListener('click', () => notify('Choose a scene or presentation to add to your rundown.'));
document.getElementById('addScene').addEventListener('click', () => notify('Create a scene in OBS, then sync it here.'));
document.getElementById('dismissTip').addEventListener('click', () => document.querySelector('.tip-card').remove());

let currentSlide = 0;
const slideCards = [...document.querySelectorAll('.slide-card')];
function selectSlide(index) {
  currentSlide = (index + 8) % 8;
  slideCards.forEach((card, i) => card.classList.toggle('selected', i === currentSlide % slideCards.length));
  document.getElementById('slideCounter').innerHTML = `${String(currentSlide + 1).padStart(2, '0')} <i>/</i> 08`;
  notify(`Slide ${String(currentSlide + 1).padStart(2, '0')} is on preview.`);
}
slideCards.forEach(card => card.addEventListener('click', () => selectSlide(Number(card.dataset.slide))));
document.getElementById('nextSlide').addEventListener('click', () => selectSlide(currentSlide + 1));
document.getElementById('nextSlideBottom').addEventListener('click', () => selectSlide(currentSlide + 1));
document.getElementById('prevSlide').addEventListener('click', () => selectSlide(currentSlide - 1));

document.querySelectorAll('.scene-item').forEach(item => item.addEventListener('click', () => {
  document.querySelectorAll('.scene-item').forEach(scene => {
    scene.classList.remove('active-scene');
    const badge = scene.querySelector('.scene-live');
    if (badge) badge.remove();
    if (!scene.querySelector('.scene-switch')) {
      const switchLabel = document.createElement('span');
      switchLabel.className = 'scene-switch';
      switchLabel.textContent = '↗';
      scene.append(switchLabel);
    }
  });
  item.classList.add('active-scene');
  item.querySelector('.scene-switch')?.remove();
  const badge = document.createElement('span');
  badge.className = 'scene-live';
  badge.innerHTML = '<i></i>LIVE';
  item.append(badge);
  notify(`${item.dataset.scene} scene is now in program.`);
}));

document.querySelectorAll('.main-nav .nav-item').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  document.querySelectorAll('.main-nav .nav-item').forEach(item => item.classList.remove('active'));
  link.classList.add('active');
  if (link.textContent.trim() !== 'Studio') notify(`${link.textContent.trim()} workspace is coming soon.`);
}));
