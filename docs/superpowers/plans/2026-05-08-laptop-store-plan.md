# 笔记本电脑销售网页实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个纯前端的笔记本电脑销售网页，包含产品展示、购物车和结算流程

**Architecture:** 单页应用 (SPA)，使用 HTML + CSS + JavaScript，localStorage 存储购物车数据

**Tech Stack:** HTML5, CSS3 (Flexbox/Grid), JavaScript ES6+

---

## 文件结构

- Create: `index.html` — 主页面结构
- Create: `styles.css` — 样式文件
- Create: `app.js` — 应用逻辑
- Create: `SPEC.md` — 设计规格副本

---

## 任务列表

### 任务 1: 创建 HTML 页面结构

**Files:**
- Create: `index.html`

- [ ] **Step 1: 创建基础 HTML 结构**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>笔记本电脑商店</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header">
        <div class="container">
            <h1 class="logo">笔记本商店</h1>
            <nav class="nav">
                <a href="#products">产品</a>
                <a href="#cart" class="cart-link">
                    购物车
                    <span id="cart-count" class="cart-count">0</span>
                </a>
            </nav>
        </div>
    </header>

    <main id="app">
        <!-- 页面内容由 JS 动态渲染 -->
    </main>

    <footer class="footer">
        <p>&copy; 2026 笔记本商店. All rights reserved.</p>
    </footer>

    <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 2: 添加首页模板**

```html
<section id="home-page" class="page active">
    <div class="banner">
        <h2>精选笔记本电脑</h2>
        <p>高性能、轻薄便携、商务娱乐两相宜</p>
    </div>
    <div class="container">
        <h3>热门产品</h3>
        <div id="featured-products" class="product-grid"></div>
    </div>
</section>
```

- [ ] **Step 3: 添加产品列表页模板**

```html
<section id="products-page" class="page">
    <div class="container">
        <h2>产品列表</h2>
        <div class="filters">
            <select id="category-filter">
                <option value="all">全部分类</option>
                <option value="ultrabook">轻薄本</option>
                <option value="gaming">游戏本</option>
                <option value="business">商务本</option>
            </select>
            <select id="sort-filter">
                <option value="default">默认排序</option>
                <option value="price-asc">价格从低到高</option>
                <option value="price-desc">价格从高到低</option>
            </select>
        </div>
        <div id="product-list" class="product-grid"></div>
    </div>
</section>
```

- [ ] **Step 4: 添加产品详情页模板**

```html
<section id="detail-page" class="page">
    <div class="container">
        <button onclick="app.goBack()" class="back-btn">返回</button>
        <div id="product-detail" class="detail-container"></div>
    </div>
</section>
```

- [ ] **Step 5: 添加购物车页模板**

```html
<section id="cart-page" class="page">
    <div class="container">
        <h2>购物车</h2>
        <div id="cart-items" class="cart-items"></div>
        <div class="cart-summary">
            <p>总计: <span id="cart-total">¥0</span></p>
            <button id="checkout-btn" class="btn-primary">去结算</button>
        </div>
    </div>
</section>
```

- [ ] **Step 6: 添加结算页模板**

```html
<section id="checkout-page" class="page">
    <div class="container">
        <h2>结算</h2>
        <form id="checkout-form" class="checkout-form">
            <div class="form-group">
                <label>收货人姓名</label>
                <input type="text" name="name" required>
            </div>
            <div class="form-group">
                <label>联系电话</label>
                <input type="tel" name="phone" required>
            </div>
            <div class="form-group">
                <label>收货地址</label>
                <textarea name="address" required></textarea>
            </div>
            <div class="form-group">
                <label>支付方式</label>
                <select name="payment">
                    <option value="alipay">支付宝</option>
                    <option value="wechat">微信支付</option>
                    <option value="card">银行卡</option>
                </select>
            </div>
            <div class="order-summary">
                <p>总计: <span id="checkout-total">¥0</span></p>
            </div>
            <button type="submit" class="btn-primary">提交订单</button>
        </form>
    </div>
</section>
```

- [ ] **Step 7: 提交任务**

```bash
git add index.html
git commit -m "feat: 创建 HTML 页面结构"
```

---

### 任务 2: 创建 CSS 样式文件

**Files:**
- Create: `styles.css`

- [ ] **Step 1: 创建基础样式**

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary-color: #1a1a1a;
    --secondary-color: #0066cc;
    --bg-color: #f5f5f5;
    --text-color: #333;
    --border-color: #ddd;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    line-height: 1.6;
    color: var(--text-color);
    background-color: var(--bg-color);
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}
```

- [ ] **Step 2: 添加 Header 和 Footer 样式**

```css
.header {
    background: var(--primary-color);
    color: white;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
}

.header .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 1.5rem;
    font-weight: bold;
}

.nav {
    display: flex;
    gap: 2rem;
}

.nav a {
    color: white;
    text-decoration: none;
    position: relative;
}

.cart-link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.cart-count {
    background: var(--secondary-color);
    color: white;
    padding: 0.2rem 0.5rem;
    border-radius: 50%;
    font-size: 0.8rem;
}

.footer {
    background: var(--primary-color);
    color: white;
    text-align: center;
    padding: 2rem 0;
    margin-top: 3rem;
}
```

- [ ] **Step 3: 添加页面通用样式**

```css
.page {
    display: none;
    padding: 2rem 0;
    min-height: 60vh;
}

.page.active {
    display: block;
}

.banner {
    background: linear-gradient(135deg, #1a1a1a 0%, #333 100%);
    color: white;
    text-align: center;
    padding: 4rem 2rem;
    margin-bottom: 2rem;
}

.banner h2 {
    font-size: 2rem;
    margin-bottom: 1rem;
}

h3 {
    margin: 2rem 0 1rem;
    font-size: 1.5rem;
}
```

- [ ] **Step 4: 添加产品卡片样式**

```css
.product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
    margin: 2rem 0;
}

.product-card {
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    transition: transform 0.3s, box-shadow 0.3s;
    cursor: pointer;
}

.product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0,0,0,0.15);
}

.product-card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.product-info {
    padding: 1rem;
}

.product-info h4 {
    margin-bottom: 0.5rem;
}

.product-info .price {
    color: var(--secondary-color);
    font-weight: bold;
    font-size: 1.2rem;
}

.product-info .category {
    font-size: 0.85rem;
    color: #666;
}
```

- [ ] **Step 5: 添加筛选和排序样式**

```css
.filters {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
}

.filters select {
    padding: 0.5rem 1rem;
    border: 1px solid var(--border-color);
    border-radius: 4px;
    font-size: 1rem;
}
```

- [ ] **Step 6: 添加详情页样式**

```css
.detail-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    background: white;
    padding: 2rem;
    border-radius: 8px;
}

.detail-image img {
    width: 100%;
    border-radius: 8px;
}

.detail-info h2 {
    margin-bottom: 1rem;
}

.detail-info .price {
    color: var(--secondary-color);
    font-size: 2rem;
    font-weight: bold;
    margin-bottom: 1rem;
}

.specs-table {
    width: 100%;
    margin: 1rem 0;
    border-collapse: collapse;
}

.specs-table th, .specs-table td {
    padding: 0.75rem;
    border-bottom: 1px solid var(--border-color);
    text-align: left;
}

.quantity-selector {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 1.5rem 0;
}

.quantity-selector input {
    width: 60px;
    padding: 0.5rem;
    text-align: center;
    border: 1px solid var(--border-color);
    border-radius: 4px;
}

.back-btn {
    background: none;
    border: none;
    color: var(--secondary-color);
    cursor: pointer;
    font-size: 1rem;
    margin-bottom: 1rem;
}
```

- [ ] **Step 7: 添加购物车样式**

```css
.cart-items {
    background: white;
    border-radius: 8px;
    padding: 1rem;
}

.cart-item {
    display: flex;
    gap: 1rem;
    padding: 1rem 0;
    border-bottom: 1px solid var(--border-color);
}

.cart-item:last-child {
    border-bottom: none;
}

.cart-item img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: 4px;
}

.cart-item-info {
    flex: 1;
}

.cart-item-info h4 {
    margin-bottom: 0.5rem;
}

.cart-item-actions {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.5rem;
}

.cart-item-actions .price {
    color: var(--secondary-color);
    font-weight: bold;
}

.cart-item-actions button {
    background: #e74c3c;
    color: white;
    border: none;
    padding: 0.3rem 0.8rem;
    border-radius: 4px;
    cursor: pointer;
}

.cart-summary {
    text-align: right;
    padding: 2rem;
    font-size: 1.2rem;
}

.cart-summary .btn-primary {
    margin-top: 1rem;
}
```

- [ ] **Step 8: 添加结算表单样式**

```css
.checkout-form {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    max-width: 600px;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
}

.form-group input,
.form-group textarea,
.form-group select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 4px;
    font-size: 1rem;
}

.form-group textarea {
    min-height: 100px;
    resize: vertical;
}

.order-summary {
    background: #f9f9f9;
    padding: 1rem;
    margin: 1.5rem 0;
    border-radius: 4px;
    text-align: right;
}

.order-summary .price {
    color: var(--secondary-color);
    font-weight: bold;
    font-size: 1.5rem;
}
```

- [ ] **Step 9: 添加按钮样式**

```css
.btn-primary {
    background: var(--secondary-color);
    color: white;
    border: none;
    padding: 1rem 2rem;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.3s;
}

.btn-primary:hover {
    background: #0055aa;
}

.btn-primary:disabled {
    background: #ccc;
    cursor: not-allowed;
}
```

- [ ] **Step 10: 添加响应式样式**

```css
@media (max-width: 768px) {
    .detail-container {
        grid-template-columns: 1fr;
    }

    .product-grid {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 1rem;
    }

    .header .container {
        flex-direction: column;
        gap: 1rem;
    }

    .filters {
        flex-direction: column;
    }
}
```

- [ ] **Step 11: 提交任务**

```bash
git add styles.css
git commit -m "feat: 添加 CSS 样式"
```

---

### 任务 3: 创建 JavaScript 应用逻辑

**Files:**
- Create: `app.js`

- [ ] **Step 1: 创建产品数据**

```javascript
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
```

- [ ] **Step 2: 创建应用类**

```javascript
class App {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.currentPage = 'home';
        this.productHistory = ['home'];
        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
    }
}
```

- [ ] **Step 3: 添加事件绑定方法**

```javascript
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
}
```

- [ ] **Step 4: 添加导航方法**

```javascript
navigateTo(page, productId = null) {
    this.productHistory.push(this.currentPage);
    this.currentPage = page;
    this.render();

    if (productId) {
        this.selectedProduct = this.products.find(p => p.id === productId);
    }
}

goBack() {
    if (this.productHistory.length > 1) {
        this.currentPage = this.productHistory.pop();
        this.render();
    }
}
```

- [ ] **Step 5: 添加渲染方法**

```javascript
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
    document.getElementById('cart-count').textContent = count;
}
```

- [ ] **Step 6: 添加首页渲染方法**

```javascript
renderFeaturedProducts() {
    const container = document.getElementById('featured-products');
    const featured = products.filter(p => p.featured);
    container.innerHTML = featured.map(p => this.createProductCard(p)).join('');
}
```

- [ ] **Step 7: 添加产品卡片创建方法**

```javascript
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
```

- [ ] **Step 8: 添加产品列表渲染方法**

```javascript
renderProductList(filter = 'all', sort = 'default') {
    const container = document.getElementById('product-list');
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
    const filter = document.getElementById('category-filter').value;
    const sort = document.getElementById('sort-filter').value;
    this.renderProductList(filter, sort);
}

sortProducts() {
    const filter = document.getElementById('category-filter').value;
    const sort = document.getElementById('sort-filter').value;
    this.renderProductList(filter, sort);
}
```

- [ ] **Step 9: 添加产品详情渲染方法**

```javascript
renderProductDetail() {
    const container = document.getElementById('product-detail');
    const product = this.products?.find(p => p.id === this.selectedProduct?.id) || products[0];
    this.selectedProduct = product;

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
```

- [ ] **Step 10: 添加购物车渲染方法**

```javascript
renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');

    if (this.cart.length === 0) {
        container.innerHTML = '<p class="empty-cart">购物车是空的</p>';
        totalEl.textContent = '¥0';
        document.getElementById('checkout-btn').disabled = true;
        return;
    }

    document.getElementById('checkout-btn').disabled = false;

    let total = 0;
    container.innerHTML = this.cart.map(item => {
        const product = products.find(p => p.id === item.productId);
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
```

- [ ] **Step 11: 添加购物车操作方法**

```javascript
addToCart(productId) {
    const quantity = parseInt(document.getElementById('quantity').value) || 1;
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
```

- [ ] **Step 12: 添加结算渲染和提交方法**

```javascript
renderCheckout() {
    const total = this.cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.productId);
        return sum + product.price * item.quantity;
    }, 0);
    document.getElementById('checkout-total').textContent = `¥${total.toLocaleString()}`;
}

handleCheckout() {
    const form = document.getElementById('checkout-form');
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

    alert(`订单提交成功！\n收货人: ${name}\n联系方式: ${phone}\n地址: ${address}\n支付方式: ${payment === 'alipay' ? '支付宝' : payment === 'wechat' ? '微信支付' : '银行卡'}`);
    this.navigateTo('home');
}
```

- [ ] **Step 13: 添加初始化代码**

```javascript
// 初始化应用
const app = new App();
```

- [ ] **Step 14: 提交任务**

```bash
git add app.js
git commit -m "feat: 添加 JavaScript 应用逻辑"
```

---

### 任务 4: 添加 SPEC.md 并推送到 GitHub

**Files:**
- Create: `SPEC.md`
- Modify: GitHub 推送配置

- [ ] **Step 1: 创建 SPEC.md**

```markdown
# 笔记本电脑销售网页

纯前端实现的笔记本电脑销售网页，采用简约商务风格。

## 功能特性

- [x] 产品展示（首页Banner、热门产品）
- [x] 产品列表（分类筛选、排序）
- [x] 产品详情（规格参数、数量选择）
- [x] 购物车（增删改、localStorage持久化）
- [x] 结算流程（表单验证、订单确认）
- [x] 响应式设计（移动端适配）

## 技术栈

- HTML5
- CSS3 (Flexbox/Grid)
- JavaScript ES6+
- localStorage

## 运行方式

直接在浏览器中打开 `index.html`
```

- [ ] **Step 2: 初始化 Git 仓库并提交**

```bash
git init
git add .
git commit -m "feat: 笔记本电脑销售网页 v1.0"
```

- [ ] **Step 3: 添加远程仓库并推送**

```bash
git remote add origin https://github.com/huangke1/laptop-store.git
git branch -M main
git push -u origin main
```

- [ ] **Step 4: 完成**