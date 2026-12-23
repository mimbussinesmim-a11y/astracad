const WA_PHONE = '79637951001';
const ADMIN_PIN = '1001';
const STORAGE_KEY = 'astrasad_custom_products_v1';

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

  let currentFilter = 'all';
  let activeSourceCard = null;

  function loadProducts() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return Array.isArray(window.SITE_PRODUCTS) ? [...window.SITE_PRODUCTS] : [];
  }

  let products = loadProducts();

    function saveProducts(list) {
    products = list;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      alert('Память браузера заполнена — скачайте products.js, чтобы сохранить изменения.');
    }
    updateAllCounter();
    renderProducts(currentFilter);
    renderAdminList();
  }


  function updateAllCounter() {
    if (!filterBar) return;
    const allBtn = filterBar.querySelector('[data-filter="all"]');
    if (allBtn) allBtn.textContent = 'Все растения (' + products.length + ')';
  }

      function makeWaLink(item) {
    const msg = 'Здравствуйте! Пишу с сайта «АСТРА сад».\nХочу уточнить наличие / заказать:\n' + item.title + ' — ' + item.price;
    return ['https:/', 'wa.me', WA_PHONE].join('/') + '?text=' + encodeURIComponent(msg);
  }



  // Свечение за курсором
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);
  document.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate3d(${e.clientX - 210}px, ${e.clientY - 210}px, 0)`;
  });

  // Открытие карточки с плавным полётом в центр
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
    } else {
      lightboxCard.style.transform = 'translate3d(0, 30px, 0) scale(0.9)';
    }
    lightboxCard.style.opacity = '0';
    lightbox.classList.remove('open');
  }

  // 3D-эффект внутри открытой карточки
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
    currentFilter = filter;
    const list = filter === 'all' ? products : products.filter((p) => p.cat === filter);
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
      setTimeout(() => article.classList.add('is-shown'), Math.min(index * 40, 400));
    });
  }

  updateAllCounter();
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

  // Панель управления каталогом (добавление / удаление без правки кода)
  const adminModal = document.getElementById('adminModal');
  const openAdminBtn = document.getElementById('openAdminBtn');
  const adminClose = document.getElementById('adminClose');
  const adminLock = document.getElementById('adminLock');
  const adminPanel = document.getElementById('adminPanel');
  const adminPin = document.getElementById('adminPin');
  const adminUnlockBtn = document.getElementById('adminUnlockBtn');
  const addProductForm = document.getElementById('addProductForm');
  const newFile = document.getElementById('newFile');
  const newImg = document.getElementById('newImg');
  const adminList = document.getElementById('adminList');
  const downloadProductsBtn = document.getElementById('downloadProductsBtn');
  const resetProductsBtn = document.getElementById('resetProductsBtn');

  let uploadedPreviewData = '';

  function renderAdminList() {
    if (!adminList) return;
    adminList.innerHTML = '';
    products.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'admin-row';
      row.innerHTML = `<span><b>${item.title}</b> — ${item.price}</span>`;
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'admin-del';
      delBtn.textContent = 'Удалить';
      delBtn.addEventListener('click', () => {
        saveProducts(products.filter((p) => p.id !== item.id));
      });
      row.appendChild(delBtn);
      adminList.appendChild(row);
    });
  }

  if (openAdminBtn && adminModal) {
    openAdminBtn.addEventListener('click', () => {
      adminModal.classList.add('open');
      renderAdminList();
    });
  }
  if (adminClose && adminModal) {
    adminClose.addEventListener('click', () => adminModal.classList.remove('open'));
  }
  if (adminUnlockBtn && adminPin) {
    adminUnlockBtn.addEventListener('click', () => {
      if (adminPin.value.trim() === ADMIN_PIN) {
        adminLock.style.display = 'none';
        adminPanel.style.display = 'block';
renderAdminList();
} else {
alert('Неверный PIN-код');
}
});
}
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = (ev) => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxSide = 900;
          let w = img.width;
          let h = img.height;
          if (w > maxSide || h > maxSide) {
            if (w > h) {
              h = Math.round((h * maxSide) / w);
              w = maxSide;
            } else {
              w = Math.round((w * maxSide) / h);
              h = maxSide;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (newFile) {
    newFile.addEventListener('change', async () => {
      const file = newFile.files && newFile.files[0];
      if (!file) return;
      if (newImg) newImg.value = 'images/' + file.name;
      const submitBtn = addProductForm && addProductForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      try {
        uploadedPreviewData = await compressImage(file);
      } catch (err) {
        alert('Не удалось обработать фото. Попробуйте другой файл.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  if (addProductForm) {
    addProductForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('newTitle').value.trim();
      const price = document.getElementById('newPrice').value.trim();
      const cat = document.getElementById('newCat').value;
      const tag = document.getElementById('newTag').value.trim();
      const imgPath = newImg.value.trim();
      if (!title || !price) return;
      const nextId = products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1;
      const newItem = {
        id: nextId,
        title,
        price,
        cat,
        tag,
        img: uploadedPreviewData || imgPath,
        exportImg: imgPath
      };
      saveProducts([newItem, ...products]);
      addProductForm.reset();
      uploadedPreviewData = '';
      alert('Растение «' + title + '» добавлено в каталог!');
    });
  }

if (downloadProductsBtn) {
downloadProductsBtn.addEventListener('click', () => {
const cleanList = products.map((p) => ({
id: p.id,
title: p.title,
price: p.price,
cat: p.cat,
tag: p.tag,
img: p.exportImg || p.img
}));
const content = 'window.SITE_PRODUCTS = ' + JSON.stringify(cleanList, null, 2) + ';\n';
const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'products.js';
a.click();
URL.revokeObjectURL(url);
});
}
if (resetProductsBtn) {
resetProductsBtn.addEventListener('click', () => {
localStorage.removeItem(STORAGE_KEY);
products = Array.isArray(window.SITE_PRODUCTS) ? [...window.SITE_PRODUCTS] : [];
updateAllCounter();
renderProducts(currentFilter);
renderAdminList();
});
}
// Анимации появления, меню и форма обратной связи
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
window.open(['https:/', 'wa.me', WA_PHONE].join('/') + '?text=' + encodeURIComponent(text), '_blank');
});
}
});