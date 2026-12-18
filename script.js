document.addEventListener('DOMContentLoaded', () => {
  // 1. Плавное появление элементов при прокрутке страницы
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // 2. Мобильное меню
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
      });
    });
  }

  // 3. Выбор направления из карточки -> переход к форме
  const orderButtons = document.querySelectorAll('.order-btn');
  const topicSelect = document.getElementById('topicSelect');

  orderButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedItem = btn.getAttribute('data-item');
      if (topicSelect && selectedItem) {
        topicSelect.value = selectedItem;
      }
      const contacts = document.getElementById('contacts');
      if (contacts) {
        contacts.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 4. Отправка заявки в WhatsApp АСТРА сад
  const waForm = document.getElementById('waForm');

  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('clientName').value.trim();
      const topic = topicSelect ? topicSelect.value : 'Консультация';
      const comment = document.getElementById('clientComment').value.trim();

      let text = `Здравствуйте! Пишу с сайта «АСТРА сад».\n`;
      if (name) text += `Имя: ${name}\n`;
      text += `Направление: ${topic}\n`;
      if (comment) text += `Запрос: ${comment}`;

            const phone = '79637951001';
      window.open(`https://wa.me{phone}?text=${encodeURIComponent(text)}`, '_blank');

    });
  }
});
