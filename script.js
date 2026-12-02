// 1. Плавное появление блоков при прокрутке (Scroll Reveal)
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// 2. Интерактивный маскот Ритмик на главном экране
const mascotBtn = document.getElementById('mascot-btn');
const mascotText = document.getElementById('mascot-text');
const mascotSvg = mascotBtn ? mascotBtn.querySelector('.mascot-main') : null;

const phrases = [
  'Поймал волну! Заглядывай в афишу 🎧',
  'Нужно поработать? В коворкинге быстрый Wi-Fi 💻',
  'В пятницу стендап и музыкальное лото! 🎤',
  'Планируешь праздник? Бронируй банкетный зал 🎉',
  'РИТМ Заречного — пространство под твоё желание ✨'
];
let phraseIndex = 0;

if (mascotBtn && mascotText && mascotSvg) {
  mascotBtn.addEventListener('click', () => {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    mascotText.textContent = phrases[phraseIndex];
    
    // Подпрыгивание при клике
    mascotSvg.style.transform = 'scale(1.16) rotate(8deg)';
    setTimeout(() => {
      mascotSvg.style.transform = '';
    }, 260);
  });
}

// 3. Фильтрация карточек в Афише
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

// 4. Обработка формы бронирования
const form = document.getElementById('bform');
const out = document.getElementById('out');

if (form && out) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const contact = data.get('contact');
    const zone = data.get('zone');
    const date = data.get('date') || 'не указана';
    const note = data.get('note') || 'без комментариев';

    out.style.display = 'block';
    out.textContent = `✅ Заявка сформирована!\nИмя: ${name}\nКонтакт: ${contact}\nПространство: ${zone}\nДата: ${date}\nПожелания: ${note}\n\nМы скоро свяжемся с вами в Заречном!`;
    form.reset();
  });
}
