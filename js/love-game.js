const bear = document.getElementById('bear');
const message = document.getElementById('message');
const answerArea = document.getElementById('answerArea');
const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');

function setMood(mood, text, label) {
  bear.classList.remove('is-happy', 'is-sad');
  if (mood) bear.classList.add('is-' + mood);
  bear.setAttribute('aria-label', mood === 'happy' ? 'دب سعيد' : mood === 'sad' ? 'دب حزين' : 'دب مستني الإجابة');
  message.textContent = text;
  if (label) noButton.textContent = label;
}

function moveNoButton() {
  const area = answerArea.getBoundingClientRect();
  const button = noButton.getBoundingClientRect();
  const maxX = Math.max(0, area.width - button.width);
  const maxY = Math.max(0, area.height - button.height);
  noButton.style.transform = 'none';
  noButton.style.left = Math.random() * maxX + 'px';
  noButton.style.top = Math.random() * maxY + 'px';
}

noButton.addEventListener('pointerenter', event => {
  if (event.pointerType !== 'mouse') return;
  setMood('sad', 'لأ؟ طب امسكني لو تقدر! 🥺');
  moveNoButton();
});

noButton.addEventListener('click', () => {
  setMood('sad', 'الدب زعل شوية… متأكد؟ 🥺', 'لأ؟ 😢');
  moveNoButton();
});

yesButton.addEventListener('click', () => {
  setMood('happy', 'ياااه! الدب فرحان أوي وبيحبك كمان! 💖');
  noButton.hidden = true;
  yesButton.textContent = 'وأنا كمان بحبك! 💕';
  yesButton.disabled = true;
  setTimeout(() => {
    document.getElementById('loveGame').hidden = true;
    document.getElementById('existingContent').hidden = false;
  }, 1400);
});
