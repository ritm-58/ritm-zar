// 1. Плавное появление блоков при прокрутке
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// 2. Интерактивный Ритмик на главной странице
const mascotBtn = document.getElementById('mascot-btn');
const mascotText = document.getElementById('mascot-text');
const mascotSvg = mascotBtn ? mascotBtn.querySelector('.mascot-svg') : null;

const mascotPhrases = [
  'У каждого свой ритм! Выбери свой ниже 👇',
  'Заглядывай на стендап и музыкальное лото 🎤',
  'Нужно поработать в тишине? Ждём в коворкинге 💻',
  'Готовишь праздник? Бронируй банкетный зал 🎉',
  'Ритм Заречного начинается с тебя! ✨'
];
let pIdx = 0;

if (mascotBtn && mascotText && mascotSvg) {
  mascotBtn.addEventListener('click', () => {
    pIdx = (pIdx + 1) % mascotPhrases.length;
    mascotText.textContent = mascotPhrases[pIdx];
    mascotSvg.style.transform = 'scale(1.12) rotate(-6deg)';
    setTimeout(() => { mascotSvg.style.transform = ''; }, 250);
  });
}

// 3. Переключение настроений Ритмика (блок «Какой у тебя ритм сегодня?»)
const moodCards = document.querySelectorAll('#mood-grid .mood-card');
const moodAdvice = document.getElementById('mood-advice');

moodCards.forEach((card) => {
  card.addEventListener('click', () => {
    moodCards.forEach((c) => c.classList.remove('active'));
    card.classList.add('active');
    if (moodAdvice) {
      moodAdvice.innerHTML = `<span>${card.dataset.tip}</span>`;
    }
  });
});

// 4. Фильтрация карточек в Афише
const chips = document.querySelectorAll('#chips .chip');
const events = document.querySelectorAll('#ev .ev');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
    chip.setAttribute('aria-pressed', 'true');

    const filter = chip.dataset.f;
    events.forEach((card) => {
      if (filter === 'all' || card.dataset.k === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// 5. Форма бронирования пространства
const form = document.getElementById('bform');
const out = document.getElementById('out');

if (form && out) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    out.style.display = 'block';
    out.textContent = `✅ Заявка принята!\nИмя: ${data.get('name')}\nКонтакт: ${data.get('contact')}\nПространство: ${data.get('zone')}\nДата: ${data.get('date') || 'не указана'}\nПожелания: ${data.get('note') || 'без комментариев'}\n\nКоманда РИТМА скоро свяжется с вами!`;
    form.reset();
  });
}
