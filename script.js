const PRODUCTS = [
  { id: 1, title: 'Спатифиллум крупный', price: '6 080 ₽', cat: 'blooming', tag: 'Цветущее', img: 'images/1.jpg' },
  { id: 2, title: 'Спатифиллум в белом кашпо', price: '2 940 ₽', cat: 'blooming', tag: 'Цветущее', img: 'images/2.jpg' },
  { id: 3, title: 'Лимонное дерево с плодами в керамике', price: '16 990 ₽', cat: 'exotic', tag: 'Цитрусовые', img: 'images/3.jpg' },
  { id: 4, title: 'Шеффлера пестролистная', price: '1 580 ₽', cat: 'large', tag: 'Декоративно-лиственное', img: 'images/4.jpg' },
  { id: 5, title: 'Фикус Бенджамина крупный', price: '3 930 ₽', cat: 'large', tag: 'Крупномер', img: 'images/5.jpg' },
  { id: 6, title: 'Сциндапсус расписной (Экзотика)', price: '3 200 ₽', cat: 'exotic', tag: 'Ампельное', img: 'images/6.jpg' },
  { id: 7, title: 'Кактус Маммиллярия', price: '1 360 ₽', cat: 'succulents', tag: 'Кактусы', img: 'images/7.jpg' },
  { id: 8, title: 'Кактус Цереус (голубой)', price: '1 360 ₽', cat: 'succulents', tag: 'Кактусы', img: 'images/8.jpg' },
  { id: 9, title: 'Кактус Цереус (кустовой)', price: '1 360 ₽', cat: 'succulents', tag: 'Кактусы', img: 'images/9.jpg' },
  { id: 10, title: 'Портулакария афра вариегатная', price: '1 360 ₽', cat: 'succulents', tag: 'Суккуленты', img: 'images/10.jpg' },
  { id: 11, title: 'Шлюмбергера белая (Декабрист)', price: '480 ₽', cat: 'blooming', tag: 'Цветущее', img: 'images/11.jpg' },
  { id: 12, title: 'Пилея мелколистная (Норфолк)', price: '1 250 ₽', cat: 'exotic', tag: 'Экзотика', img: 'images/12.jpg' },
  { id: 13, title: 'Крассула овата (Денежное дерево)', price: '600 ₽', cat: 'succulents', tag: 'Суккуленты', img: 'images/13.jpg' },
  { id: 14, title: 'Крассула плауновидная', price: '600 ₽', cat: 'succulents', tag: 'Суккуленты', img: 'images/14.jpg' },
  { id: 15, title: 'Крассула овата компактная', price: '600 ₽', cat: 'succulents', tag: 'Суккуленты', img: 'images/15.jpg' },
  { id: 16, title: 'Молочай Миля цветущий', price: '1 700 ₽', cat: 'blooming', tag: 'Цветущее', img: 'images/16.jpg' },
  { id: 17, title: 'Гиппеаструм (Амариллис) в зелёном воске', price: '1 400 ₽', cat: 'blooming', tag: 'Луковичные', img: 'images/17.jpg' },
  { id: 18, title: 'Гиппеаструм (Амариллис) в серебристом воске', price: '1 400 ₽', cat: 'blooming', tag: 'Луковичные', img: 'images/18.jpg' },
  { id: 19, title: 'Гиацинт в красном горшке', price: '200 ₽', cat: 'blooming', tag: 'Луковичные', img: 'images/19.jpg' },
  { id: 20, title: 'Гиацинт микс в розовом горшке', price: '200 ₽', cat: 'blooming', tag: 'Луковичные', img: 'images/20.jpg' },
  { id: 21, title: 'Кумкват (Фортунелла) с плодами', price: '12 490 ₽', cat: 'exotic', tag: 'Цитрусовые', img: 'images/21.jpg' },
  { id: 22, title: 'Юкка слоновая на стволе', price: '5 900 ₽', cat: 'large', tag: 'Крупномер', img: 'images/22.jpg' },
  { id: 23, title: 'Юкка слоновая высокая', price: '5 900 ₽', cat: 'large', tag: 'Крупномер', img: 'images/23.jpg' },
  { id: 24, title: 'Сансевиерия Лауренти', price: '3 000 ₽', cat: 'succulents', tag: 'Неприхотливое', img: 'images/24.jpg' },
  { id: 25, title: 'Сансевиерия Лауренти крупномер', price: '12 600 ₽', cat: 'large', tag: 'Крупномер', img: 'images/25.jpg' },
  { id: 26, title: 'Замиокулькас (Долларовое дерево)', price: '3 360 ₽', cat: 'large', tag: 'Декоративно-лиственное', img: 'images/26.jpg' },
  { id: 27, title: 'Замиокулькас пышный куст', price: '3 360 ₽', cat: 'large', tag: 'Декоративно-лиственное', img: 'images/27.jpg' },
  { id: 28, title: 'Драцена окаймлённая (Маргината)', price: '3 300 ₽', cat: 'large', tag: 'Крупномер', img: 'images/28.jpg' },
  { id: 29, title: 'Крассула Хоббит (Коралл)', price: '950 ₽', cat: 'succulents', tag: 'Суккуленты', img: 'images/29.jpg' },
  { id: 30, title: 'Крассула овата (средний горшок)', price: '950 ₽', cat: 'succulents', tag: 'Суккуленты', img: 'images/30.jpg' },
  { id: 31, title: 'Драцена окаймлённая трёхствольная', price: '7 600 ₽', cat: 'large', tag: 'Крупномер', img: 'images/31.jpg' },
  { id: 32, title: 'Сансевиерия цилиндрика плетёная', price: '950 ₽', cat: 'succulents', tag: 'Суккуленты', img: 'images/32.jpg' },
  { id: 33, title: 'Крассула овата кустовая', price: '950 ₽', cat: 'succulents', tag: 'Суккуленты', img: 'images/33.jpg' },
  { id: 34, title: 'Орхидея Фаленопсис сиреневая венозная', price: '1 800 ₽', cat: 'blooming', tag: 'Орхидеи', img: 'images/34.jpg' },
  { id: 35, title: 'Орхидея Фаленопсис жёлто-персиковая', price: '1 800 ₽', cat: 'blooming', tag: 'Орхидеи', img: 'images/35.jpg' },
  { id: 36, title: 'Фикус Бенджамина Даниэль', price: '3 930 ₽', cat: 'large', tag: 'Крупномер', img: 'images/36.jpg' },
  { id: 37, title: 'Фикус Лирата (Лировидный) крупный', price: '5 990 ₽', cat: 'large', tag: 'Крупномер', img: 'images/37.jpg' }
];

const WA_PHONE = '79637951001';
document.addEventListener('DOMContentLoaded', () => {
  const productsGrid = document.getElementById('productsGrid');
  const filterBar = document.getElementById('filterBar');
  const lightbox = document.getElementById('lightbox');
  const lightboxCard = document.querySelector('.lightbox-card');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxPrice = document.getElementById('lightboxPrice');
  const lightboxWa = document.getElementById('lightboxWa');
  const lightboxClose = document.getElementById('lightboxClose');

  let activeSourceCard = null;

  // Мягкое свечение за курсором на главной странице
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate3d(${e.clientX - 210}px, ${e.clientY - 210}px, 0)`;
  });

  function makeWaLink(item) {
    const msg = 'Здравствуйте! Пишу с сайта «АСТРА сад».\nХочу уточнить наличие / заказать:\n' + item.title + ' — ' + item.price;
    return 'https://wa.me' + WA_PHONE + '?text=' + encodeURIComponent(msg);
  }

  // Плавный полёт карточки из её ячейки в центр экрана (FLIP)
  function openLightbox(item, sourceEl) {
    if (!lightbox || !lightboxCard) return;
    activeSourceCard = sourceEl;

    lightboxImg.src = item.img;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxPrice.textContent = item.price;
    lightboxWa.href = makeWaLink(item);

    lightboxCard.classList.remove('is-tilting');
    lightboxCard.style.transition = 'none';
    lightboxCard.style.transform = 'none';
    lightboxCard.style.opacity = '0';

    lightbox.classList.add('open');

    requestAnimationFrame(() => {
      const targetRect = lightboxCard.getBoundingClientRect();
      if (sourceEl) {
        const srcRect = sourceEl.getBoundingClientRect();
        const dx = (srcRect.left + srcRect.width / 2) - (targetRect.left + targetRect.width / 2);
        const dy = (srcRect.top + srcRect.height / 2) - (targetRect.top + targetRect.height / 2);
        const scale = Math.max(0.45, srcRect.width / targetRect.width);
        lightboxCard.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
      } else {
        lightboxCard.style.transform = 'translate3d(0, 40px, 0) scale(0.88)';
      }

      requestAnimationFrame(() => {
        lightboxCard.style.transition = '';
        lightboxCard.style.opacity = '1';
        lightboxCard.style.transform = 'translate3d(0, 0, 0) scale(1)';
      });
    });
  }

  // Плавный возврат карточки обратно в её ячейку при закрытии
  function closeLightbox() {
    if (!lightbox || !lightboxCard || !lightbox.classList.contains('open')) return;
    lightboxCard.classList.remove('is-tilting');
    lightboxCard.style.transition = '';

    if (activeSourceCard) {
      const targetRect = lightboxCard.getBoundingClientRect();
      const srcRect = activeSourceCard.getBoundingClientRect();
      const dx = (srcRect.left + srcRect.width / 2) - (targetRect.left + targetRect.width / 2);
      const dy = (srcRect.top + srcRect.height / 2) - (targetRect.top + targetRect.height / 2);
      const scale = Math.max(0.45, srcRect.width / targetRect.width);

      lightboxCard.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
      lightboxCard.style.opacity = '0';
    } else {
      lightboxCard.style.transform = 'translate3d(0, 30px, 0) scale(0.9)';
      lightboxCard.style.opacity = '0';
    }

    lightbox.classList.remove('open');
  }

  // Выразительный 3D-наклон и блик внутри открытой карточки
  if (lightboxCard) {
    lightboxCard.addEventListener('mousemove', (e) => {
      if (!lightbox.classList.contains('open')) return;
      const rect = lightboxCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -12;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 12;

      lightboxCard.classList.add('is-tilting');
      lightboxCard.style.setProperty('--lx', x + 'px');
      lightboxCard.style.setProperty('--ly', y + 'px');
      lightboxCard.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.02)`;
    });

    lightboxCard.addEventListener('mouseleave', () => {
      if (!lightbox.classList.contains('open')) return;
      lightboxCard.classList.remove('is-tilting');
      lightboxCard.style.transform = 'translate3d(0, 0, 0) scale(1)';
    });
  }

  function renderProducts(filter = 'all') {
    if (!productsGrid) return;
    const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);
    productsGrid.innerHTML = '';

    list.forEach((item, index) => {
      const article = document.createElement('article');
      article.className = 'product-card card-enter';

      const photoBox = document.createElement('div');
      photoBox.className = 'product-photo';

      const img = document.createElement('img');
      img.src = item.img;
      img.alt = item.title;
      img.loading = 'lazy';

      const badge = document.createElement('span');
      badge.className = 'product-badge';
      badge.textContent = item.tag;

      photoBox.appendChild(img);
      photoBox.appendChild(badge);

      const body = document.createElement('div');
      body.className = 'product-body';

      const title = document.createElement('h3');
      title.className = 'product-title';
      title.textContent = item.title;

      const price = document.createElement('div');
      price.className = 'product-price';
      price.textContent = item.price;

      const btn = document.createElement('a');
      btn.className = 'product-btn';
      btn.href = makeWaLink(item);
      btn.target = '_blank';
      btn.textContent = 'Заказать в WhatsApp';
      btn.addEventListener('click', (e) => e.stopPropagation());

      body.appendChild(title);
      body.appendChild(price);
      body.appendChild(btn);

      article.appendChild(photoBox);
      article.appendChild(body);
      article.addEventListener('click', () => openLightbox(item, article));

      productsGrid.appendChild(article);

      setTimeout(() => {
        article.classList.add('is-shown');
      }, Math.min(index * 40, 400));
    });
  }

  renderProducts('all');

  if (filterBar) {
    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.getAttribute('data-filter'));
      });
    });
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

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
    { threshold: 0.1 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => nav.classList.remove('open'));
    });
  }

  const orderButtons = document.querySelectorAll('.order-btn');
  const topicSelect = document.getElementById('topicSelect');
  orderButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedItem = btn.getAttribute('data-item');
      if (topicSelect && selectedItem) topicSelect.value = selectedItem;
      const contacts = document.getElementById('contacts');
      if (contacts) contacts.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const waForm = document.getElementById('waForm');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value.trim();
      const topic = topicSelect ? topicSelect.value : 'Консультация';
      const comment = document.getElementById('clientComment').value.trim();

      let text = 'Здравствуйте! Пишу с сайта «АСТРА сад».\n';
      if (name) text += 'Имя: ' + name + '\n';
      text += 'Направление: ' + topic + '\n';
      if (comment) text += 'Запрос: ' + comment;

      window.open('https://wa.me' + WA_PHONE + '?text=' + encodeURIComponent(text), '_blank');
    });
  }
});
