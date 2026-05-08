// 产品数据
const products = [
    {
        id: 1,
        name: '联想ThinkBook 14+',
        price: 5999,
        image: 'https://img.alicdn.com/bao/uploaded/img.alicdn.com/bao/uploaded/TB1Xj9KVXXXXXXaXVXX.Sut9FXX.jpg',
        category: 'ultrabook',
        categoryName: '轻薄本',
        featured: true,
        specs: {
            cpu: 'Intel i5-13500H',
            memory: '16GB DDR5',
            storage: '512GB SSD',
            screen: '14英寸 2.8K 90Hz'
        }
    },
    {
        id: 2,
        name: '联想拯救者R9000P',
        price: 8999,
        image: 'https://img.alicdn.com/bao/uploaded/img.alicdn.com/bao/uploaded/TB1aQ5KVXXXXXXbapXX.Sut9FXX.jpg',
        category: 'gaming',
        categoryName: '游戏本',
        featured: true,
        specs: {
            cpu: 'AMD R7-7745HX',
            memory: '16GB DDR5',
            storage: '1TB SSD',
            screen: '16英寸 2.5K 240Hz'
        }
    },
    {
        id: 3,
        name: 'ThinkPad X1 Carbon',
        price: 12999,
        image: 'https://img.alicdn.com/bao/uploaded/img.alicdn.com/bao/uploaded/TB1C95KVXXXXXbzXVXX.Sut9FXX.jpg',
        category: 'business',
        categoryName: '商务本',
        featured: true,
        specs: {
            cpu: 'Intel i7-1365U',
            memory: '16GB LPDDR5',
            storage: '512GB SSD',
            screen: '14英寸 2.8K OLED'
        }
    },
    {
        id: 4,
        name: '小新Pro 16',
        price: 5499,
        image: 'https://img.alicdn.com/bao/uploaded/img.alicdn.com/bao/uploaded/TB1Kj9KVXXXXXXaXVXX.Sut9FXX.jpg',
        category: 'ultrabook',
        categoryName: '轻薄本',
        featured: false,
        specs: {
            cpu: 'AMD R7-7840HS',
            memory: '32GB LPDDR5',
            storage: '1TB SSD',
            screen: '16英寸 2.5K 120Hz'
        }
    },
    {
        id: 5,
        name: '拯救者Y7000P',
        price: 7499,
        image: 'https://img.alicdn.com/bao/uploaded/img.alicdn.com/bao/uploaded/TB1YQ5KVXXXXXXbapXX.Sut9FXX.jpg',
        category: 'gaming',
        categoryName: '游戏本',
        featured: false,
        specs: {
            cpu: 'Intel i5-13500H',
            memory: '16GB DDR5',
            storage: '512GB SSD',
            screen: '15.6英寸 2.5K 165Hz'
        }
    },
    {
        id: 6,
        name: '昭阳X3',
        price: 4299,
        image: 'https://img.alicdn.com/bao/uploaded/img.alicdn.com/bao/uploaded/TB1Zj9KVXXXXXXaXVXX.Sut9FXX.jpg',
        category: 'business',
        categoryName: '商务本',
        featured: false,
        specs: {
            cpu: 'Intel i3-1315U',
            memory: '8GB DDR4',
            storage: '256GB SSD',
            screen: '14英寸 FHD'
        }
    }
];

// 应用类
class App {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.currentPage = 'home';
        this.productHistory = ['home'];
        this.selectedProduct = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
    }

    bindEvents() {
        // 导航链接
        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href === '#products') this.navigateTo('products');
                else if (href === '#cart') this.navigateTo('cart');
            });
        });

        // 结算表单
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'checkout-form') {
                e.preventDefault();
                this.handleCheckout();
            }
        });

        // 分类筛选
        document.addEventListener('change', (e) => {
            if (e.target.id === 'category-filter') {
                this.filterProducts();
            }
            if (e.target.id === 'sort-filter') {
                this.sortProducts();
            }
        });

        // 去结算按钮
        document.addEventListener('click', (e) => {
            if (e.target.id === 'checkout-btn') {
                this.navigateTo('checkout');
            }
        });
    }

    navigateTo(page, productId = null) {
        this.productHistory.push(this.currentPage);
        this.currentPage = page;
        this.render();

        if (productId) {
            this.selectedProduct = products.find(p => p.id === productId);
        }
    }

    goBack() {
        if (this.productHistory.length > 1) {
            this.currentPage = this.productHistory.pop();
            this.render();
        }
    }

    render() {
        // 隐藏所有页面
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

        // 显示当前页面
        const pageElement = document.getElementById(`${this.currentPage}-page`);
        if (pageElement) pageElement.classList.add('active');

        // 更新购物车数量
        this.updateCartCount();

        // 根据当前页面渲染内容
        switch (this.currentPage) {
            case 'home':
                this.renderFeaturedProducts();
                break;
            case 'products':
                this.renderProductList();
                break;
            case 'detail':
                this.renderProductDetail();
                break;
            case 'cart':
                this.renderCart();
                break;
            case 'checkout':
                this.renderCheckout();
                break;
        }
    }

    updateCartCount() {
        const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const countEl = document.getElementById('cart-count');
        if (countEl) countEl.textContent = count;
    }

    renderFeaturedProducts() {
        const container = document.getElementById('featured-products');
        if (!container) return;
        const featured = products.filter(p => p.featured);
        container.innerHTML = featured.map(p => this.createProductCard(p)).join('');
    }

    createProductCard(product) {
        return `
            <div class="product-card" onclick="app.navigateTo('detail', ${product.id})">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}'">
                <div class="product-info">
                    <span class="category">${product.categoryName}</span>
                    <h4>${product.name}</h4>
                    <p class="price">¥${product.price.toLocaleString()}</p>
                </div>
            </div>
        `;
    }

    renderProductList(filter = 'all', sort = 'default') {
        const container = document.getElementById('product-list');
        if (!container) return;

        let filtered = filter === 'all'
            ? [...products]
            : products.filter(p => p.category === filter);

        if (sort === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        }

        container.innerHTML = filtered.map(p => this.createProductCard(p)).join('');
    }

    filterProducts() {
        const filter = document.getElementById('category-filter')?.value || 'all';
        const sort = document.getElementById('sort-filter')?.value || 'default';
        this.renderProductList(filter, sort);
    }

    sortProducts() {
        const filter = document.getElementById('category-filter')?.value || 'all';
        const sort = document.getElementById('sort-filter')?.value || 'default';
        this.renderProductList(filter, sort);
    }

    renderProductDetail() {
        const container = document.getElementById('product-detail');
        if (!container) return;

        const product = this.selectedProduct || products[0];

        container.innerHTML = `
            <div class="detail-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(product.name)}'">
            </div>
            <div class="detail-info">
                <h2>${product.name}</h2>
                <p class="category">${product.categoryName}</p>
                <p class="price">¥${product.price.toLocaleString()}</p>
                <table class="specs-table">
                    <tr><th>CPU</th><td>${product.specs.cpu}</td></tr>
                    <tr><th>内存</th><td>${product.specs.memory}</td></tr>
                    <tr><th>存储</th><td>${product.specs.storage}</td></tr>
                    <tr><th>屏幕</th><td>${product.specs.screen}</td></tr>
                </table>
                <div class="quantity-selector">
                    <label>数量:</label>
                    <input type="number" id="quantity" value="1" min="1" max="10">
                </div>
                <button class="btn-primary" onclick="app.addToCart(${product.id})">加入购物车</button>
            </div>
        `;
    }

    renderCart() {
        const container = document.getElementById('cart-items');
        const totalEl = document.getElementById('cart-total');
        if (!container || !totalEl) return;

        const checkoutBtn = document.getElementById('checkout-btn');

        if (this.cart.length === 0) {
            container.innerHTML = '<p class="empty-cart">购物车是空的</p>';
            totalEl.textContent = '¥0';
            if (checkoutBtn) checkoutBtn.disabled = true;
            return;
        }

        if (checkoutBtn) checkoutBtn.disabled = false;

        let total = 0;
        container.innerHTML = this.cart.map(item => {
            const product = products.find(p => p.id === item.productId);
            if (!product) return '';
            total += product.price * item.quantity;
            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/100x100?text=${encodeURIComponent(product.name)}'">
                    <div class="cart-item-info">
                        <h4>${product.name}</h4>
                        <p class="price">¥${product.price.toLocaleString()}</p>
                    </div>
                    <div class="cart-item-actions">
                        <p class="price">¥${(product.price * item.quantity).toLocaleString()}</p>
                        <div>
                            <button onclick="app.updateQuantity(${product.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="app.updateQuantity(${product.id}, 1)">+</button>
                            <button onclick="app.removeFromCart(${product.id})">删除</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        totalEl.textContent = `¥${total.toLocaleString()}`;
    }

    addToCart(productId) {
        const quantityInput = document.getElementById('quantity');
        const quantity = parseInt(quantityInput?.value) || 1;
        const existingItem = this.cart.find(item => item.productId === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({ productId, quantity });
        }

        this.saveCart();
        this.updateCartCount();
        alert('已加入购物车');
    }

    updateQuantity(productId, delta) {
        const item = this.cart.find(item => item.productId === productId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
                return;
            }
        }
        this.saveCart();
        this.render();
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.productId !== productId);
        this.saveCart();
        this.render();
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    renderCheckout() {
        const totalEl = document.getElementById('checkout-total');
        if (!totalEl) return;

        const total = this.cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.productId);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);
        totalEl.textContent = `¥${total.toLocaleString()}`;
    }

    handleCheckout() {
        const form = document.getElementById('checkout-form');
        if (!form) return;

        const formData = new FormData(form);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const address = formData.get('address');
        const payment = formData.get('payment');

        if (!name || !phone || !address) {
            alert('请填写完整信息');
            return;
        }

        // 清空购物车
        this.cart = [];
        this.saveCart();
        this.updateCartCount();

        const paymentName = payment === 'alipay' ? '支付宝' : payment === 'wechat' ? '微信支付' : '银行卡';
        alert(`订单提交成功！\n收货人: ${name}\n联系方式: ${phone}\n地址: ${address}\n支付方式: ${paymentName}`);
        this.navigateTo('home');
    }
}

// 初始化应用
const app = new App();