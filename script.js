// PHONEFIX - ОСНОВНОЙ СКРИПТ

document.addEventListener('DOMContentLoaded', function() {

    // ========== ДАННЫЕ ==========
    const servicesData = [
        { id: 1, category: 'iphone', icon: 'https://avatars.mds.yandex.net/i?id=41916cb0cccd8a42571a45e44c76a175c1abe8f9-9008017-images-thumbs&n=13', title: 'Замена экрана iPhone', description: 'Оригинальный дисплей с тачскрином', price: 3500, time: '30-60 мин', badge: 'Популярное' },
        { id: 2, category: 'samsung', icon: 'https://avatars.mds.yandex.net/i?id=0edad93b9cbcc242cf4850f1079295013759eadf-5233011-images-thumbs&n=13', title: 'Замена экрана Samsung', description: 'Super AMOLED дисплей', price: 4500, time: '40-70 мин', badge: 'Хит продаж' },
        { id: 3, category: 'all', icon: 'https://avatars.mds.yandex.net/i?id=50ccba97fd8c0eeebdcc4523ed2930fb7f438369-5258284-images-thumbs&n=13', title: 'Замена аккумулятора', description: 'Батарея повышенной емкости', price: 1900, time: '20-30 мин' },
        { id: 4, category: 'all', icon: 'https://avatars.mds.yandex.net/i?id=657e521a11f337e23478fb38050a1165043eb870-12422391-images-thumbs&n=13', title: 'Замена камеры', description: 'Чистые линзы, четкая фокусировка', price: 2200, time: '40-60 мин' },
        { id: 5, category: 'all', icon: 'https://avatars.mds.yandex.net/i?id=adc2bce245a95f2e805e1e5be0cb529138e4b85e-8803246-images-thumbs&n=13', title: 'Ремонт после воды', description: 'Чистка платы, замена компонентов', price: 1200, time: '2-4 часа', badge: 'Срочно' },
        { id: 6, category: 'all', icon: 'https://avatars.mds.yandex.net/i?id=381942cf8aa4ffed09514bcd02e547a97a0497bb-5299030-images-thumbs&n=13', title: 'Замена разъема зарядки', description: 'Восстановление зарядки', price: 1800, time: '45-90 мин' },
        { id: 7, category: 'xiaomi', icon: 'https://avatars.mds.yandex.net/i?id=0ffef9620c8afb31638c8b9ab6937f6010c4b16f-9182266-images-thumbs&n=13', title: 'Ремонт Xiaomi', description: 'Ремонт любой сложности', price: 2800, time: '30-60 мин' },
        { id: 8, category: 'other', icon: 'https://avatars.mds.yandex.net/i?id=47ed56129151b92d9159f01a1ff6552249834cef-5351090-images-thumbs&n=13', title: 'Диагностика', description: 'Полная проверка устройства', price: 0, time: '15-20 мин', badge: 'Бесплатно' },
        { id: 9, category: 'all', icon: 'https://avatars.mds.yandex.net/i?id=4361bf6926a6fd1c4d5b48f2fc47a95e4dd88f8a-5313756-images-thumbs&n=13', title: 'Замена корпуса', description: 'Обновление внешнего вида', price: 3200, time: '60-90 мин' },
        { id: 10, category: 'all', icon: 'https://avatars.mds.yandex.net/i?id=57bbb1fb83733f18fea9f0b381d3f843083403cb-5213237-images-thumbs&n=13', title: 'Ремонт динамика', description: 'Чистка или замена', price: 1500, time: '30-45 мин' },
        { id: 11, category: 'iphone', icon: 'https://avatars.mds.yandex.net/i?id=369daf07dcccbe314d5022f3d2d0f5bb2853ece7-5578456-images-thumbs&n=13', title: 'Замена стекла iPhone', description: 'С сохранением дисплея', price: 2500, time: '60-90 мин' },
        { id: 12, category: 'all', icon: 'https://avatars.mds.yandex.net/i?id=8fc31a1d01a0a7e3c424002f444bb4c9ff4994ff-4445663-images-thumbs&n=13', title: 'Ремонт кнопок', description: 'Home, громкости, питания', price: 1200, time: '30-50 мин' }
    ];

    const reviewsData = [
        { name: 'Анна Петрова', avatar: 'https://randomuser.me/api/portraits/women/1.jpg', rating: 5, text: 'Отличный сервис! Заменили экран за 40 минут. Качество супер, гарантию дали. Рекомендую!', date: '2 дня назад' },
        { name: 'Сергей Иванов', avatar: 'https://randomuser.me/api/portraits/men/1.jpg', rating: 5, text: 'Уронил в воду, думал всё. Ребята спасли, почистили, заменили динамик. Работает как новый!', date: '5 дней назад' },
        { name: 'Мария Соколова', avatar: 'https://randomuser.me/api/portraits/women/2.jpg', rating: 5, text: 'Быстро заменили аккумулятор на Samsung. Держит заряд 2 дня. Цены адекватные.', date: '1 неделю назад' },
        { name: 'Дмитрий Козлов', avatar: 'https://randomuser.me/api/portraits/men/2.jpg', rating: 4, text: 'Ремонтировал Xiaomi - замена дисплея. Сделали быстро, цена средняя.', date: '2 недели назад' },
        { name: 'Елена Ветрова', avatar: 'https://randomuser.me/api/portraits/women/3.jpg', rating: 5, text: 'Заменили камеру на iPhone. Фото снова четкие. Спасибо!', date: '3 недели назад' },
        { name: 'Алексей Новиков', avatar: 'https://randomuser.me/api/portraits/men/3.jpg', rating: 5, text: 'Лучший сервис в городе! Ремонтировал уже 3 телефона. Всегда быстро и качественно.', date: '1 месяц назад' }
    ];

    const pricingData = {
        iphone: [['Замена экрана', '3500 ₽', '4500 ₽', '30-60 мин'], ['Замена аккумулятора', '1900 ₽', '2200 ₽', '20-30 мин'], ['Замена камеры', '2200 ₽', '2800 ₽', '40-60 мин'], ['Ремонт после воды', 'от 1200 ₽', 'от 1500 ₽', '2-4 часа'], ['Замена корпуса', '3200 ₽', '3800 ₽', '60-90 мин']],
        samsung: [['Замена экрана', '4500 ₽', '5500 ₽', '40-70 мин'], ['Замена аккумулятора', '1800 ₽', '2000 ₽', '20-30 мин'], ['Замена камеры', '2500 ₽', '3000 ₽', '40-60 мин'], ['Ремонт после воды', 'от 1300 ₽', 'от 1600 ₽', '2-4 часа'], ['Замена корпуса', '3000 ₽', '3500 ₽', '60-90 мин']],
        xiaomi: [['Замена экрана', '2800 ₽', '3500 ₽', '30-60 мин'], ['Замена аккумулятора', '1500 ₽', '1800 ₽', '20-30 мин'], ['Замена камеры', '1800 ₽', '2200 ₽', '40-60 мин'], ['Ремонт после воды', 'от 1000 ₽', 'от 1300 ₽', '2-4 часа'], ['Замена корпуса', '2500 ₽', '2800 ₽', '60-90 мин']],
        other: [['Замена экрана', '2500 ₽', '3000 ₽', '30-60 мин'], ['Замена аккумулятора', '1400 ₽', '1600 ₽', '20-30 мин'], ['Замена камеры', '1600 ₽', '2000 ₽', '40-60 мин'], ['Ремонт после воды', 'от 900 ₽', 'от 1200 ₽', '2-4 часа'], ['Замена корпуса', '2200 ₽', '2600 ₽', '60-90 мин']]
    };

    // ========== КОРЗИНА ==========
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); }

    function updateCart() {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const totalQuantity = cart.reduce((s, i) => s + i.quantity, 0);
        const totalPrice = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
        if (cartCount) cartCount.textContent = totalQuantity;
        if (cartItems) {
            if (cart.length === 0) {
                cartItems.innerHTML = '<div class="cart-empty">Корзина пуста</div>';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.icon}" class="cart-item-image">
                        <div class="cart-item-info">
                            <div class="cart-item-title">${item.title}</div>
                            <div class="cart-item-price">${item.price} ₽ × ${item.quantity}</div>
                        </div>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
                    </div>
                `).join('');
            }
        }
        if (cartTotal) cartTotal.textContent = totalPrice + ' ₽';
    }

    window.addToCart = function(id) {
        const service = servicesData.find(s => s.id === id);
        if (!service) return;
        const existing = cart.find(i => i.id === id);
        if (existing) existing.quantity++;
        else cart.push({ ...service, quantity: 1 });
        updateCart();
        saveCart();
        showNotification('✓ Услуга добавлена в корзину');
    };

    window.removeFromCart = function(id) {
        cart = cart.filter(i => i.id !== id);
        updateCart();
        saveCart();
    };

    function showNotification(msg) {
        const n = document.createElement('div');
        n.textContent = msg;
        n.style.cssText = 'position:fixed;bottom:80px;right:20px;background:#10b981;color:#fff;padding:12px 24px;border-radius:12px;z-index:9999;animation:fadeIn 0.3s ease';
        document.body.appendChild(n);
        setTimeout(() => n.remove(), 2500);
    }

    // ========== РЕНДЕР ==========
    function renderServices(filter = 'all') {
        const grid = document.getElementById('servicesGrid');
        if (!grid) return;
        const filtered = filter === 'all' ? servicesData : servicesData.filter(s => s.category === filter || s.category === 'all');
        grid.innerHTML = filtered.map(s => `
            <div class="service-card">
                ${s.badge ? `<span class="service-badge">${s.badge}</span>` : ''}
                <img src="${s.icon}" class="service-image" alt="${s.title}">
                <div class="service-content">
                    <h3>${s.title}</h3>
                    <p class="service-desc">${s.description}</p>
                    <div class="service-price">${s.price === 0 ? 'Бесплатно' : 'от ' + s.price + ' ₽'}</div>
                    <div class="service-time">⏱️ ${s.time}</div>
                    <button class="btn-add-cart" onclick="addToCart(${s.id})"><i class="fas fa-shopping-cart"></i> В корзину</button>
                </div>
            </div>
        `).join('');
    }

    function renderPricing() {
        for (const [brand, items] of Object.entries(pricingData)) {
            const tbody = document.getElementById(`${brand}Prices`);
            if (tbody) tbody.innerHTML = items.map(item => `<tr><td>${item[0]}</td><td>${item[1]}</td><td>${item[2]}</td><td>${item[3]}</td><td><button class="btn btn-primary btn-small" onclick="scrollToContact()">Записаться</button></td></tr>`).join('');
        }
    }

    function renderReviews() {
        const grid = document.getElementById('reviewsGrid');
        if (grid) grid.innerHTML = reviewsData.map(r => `
            <div class="review-card">
                <div class="review-header">
                    <img src="${r.avatar}" class="review-avatar">
                    <div class="review-info">
                        <h4>${r.name}</h4>
                        <div class="review-rating">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} <span style="color:#94a3b8;margin-left:8px;">${r.date}</span></div>
                    </div>
                </div>
                <p class="review-text">${r.text}</p>
            </div>
        `).join('');
    }

    window.scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

    // ========== ФИЛЬТРЫ И ТАБЫ ==========
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderServices(this.dataset.filter);
        });
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            document.getElementById(this.dataset.tab).classList.add('active');
        });
    });

    // ========== FAQ ==========
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => q.parentElement.classList.toggle('active'));
    });

    // ========== КОРЗИНА (открытие/закрытие) ==========
    const cartIcon = document.getElementById('cartIcon');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cartIcon) cartIcon.onclick = () => cartOverlay.classList.add('active');
    if (cartClose) cartClose.onclick = () => cartOverlay.classList.remove('active');
    if (cartOverlay) cartOverlay.onclick = (e) => { if (e.target === cartOverlay) cartOverlay.classList.remove('active'); };
    if (checkoutBtn) checkoutBtn.onclick = () => { if (cart.length) { cartOverlay.classList.remove('active'); scrollToContact(); } else alert('Корзина пуста'); };

    // ========== МОБИЛЬНОЕ МЕНЮ ==========
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('nav');
    if (mobileBtn && nav) {
        mobileBtn.onclick = () => nav.classList.toggle('active');
        document.querySelectorAll('.nav-link').forEach(l => l.onclick = () => nav.classList.remove('active'));
        document.onclick = (e) => { if (nav.classList.contains('active') && !nav.contains(e.target) && !mobileBtn.contains(e.target)) nav.classList.remove('active'); };
    }

    // ========== ФОРМА ==========
    const form = document.getElementById('contactForm');
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            if (!name || !phone) return alert('Заполните имя и телефон');
            alert(`Спасибо, ${name}! Заявка принята. Мы свяжемся с вами по номеру ${phone}`);
            form.reset();
        };
    }

    // ========== ПЛАВНАЯ ПРОКРУТКА ==========
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
        });
    });

    // ========== ИНИЦИАЛИЗАЦИЯ ==========
    renderServices();
    renderPricing();
    renderReviews();
    updateCart();

    // Стиль для анимации
    const style = document.createElement('style');
    style.textContent = '@keyframes fadeIn{from{opacity:0;transform:translateX(100%)}to{opacity:1;transform:translateX(0)}}';
    document.head.appendChild(style);
});