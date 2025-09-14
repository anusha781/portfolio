// Product Store Application
class ProductStore {
    constructor() {
        this.products = this.initProducts();
        this.filteredProducts = [...this.products];
        this.currentCategory = 'all';
        this.currentSort = 'default';
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderProducts();
    }

    bindEvents() {
        const categoryFilter = document.getElementById('categoryFilter');
        const priceSort = document.getElementById('priceSort');

        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.filterByCategory(e.target.value);
            });
        }

        if (priceSort) {
            priceSort.addEventListener('change', (e) => {
                this.sortByPrice(e.target.value);
            });
        }
    }

    initProducts() {
        return [
           {

            id: 1,
  name: "Wireless Bluetooth Headphones",
  image: "https://www.boat-lifestyle.com/cdn/shop/products/main2_b66dce6b-710d-49cb-9d1c-2bc8c9c0ab15_600x.png?v=1645698328",
  price: 1999,
  category: "Electronics",
  description: "Comfortable over-ear headphones with deep bass and noise cancellation."
},
            {
                id: 2,
                name: 'Smartphone 128GB',
                category: 'electronics',
                price: 599.99,
                image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
                description: 'Latest smartphone with advanced camera and long battery life.'
            },
            {
                id: 3,
                name: 'Laptop Computer',
                category: 'electronics',
                price: 999.99,
                image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
                description: 'Powerful laptop perfect for work and gaming.'
            },
            {
                id: 4,
                name: 'Cotton T-Shirt',
                category: 'clothing',
                price: 19.99,
                image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
                description: 'Comfortable 100% cotton t-shirt in various colors.'
            },
            {
                id:5,
  name: "Denim Jeans",
  image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&h=600&fit=crop",
  price: 1499,
  category: "Clothing",
  description: "Classic blue denim jeans with a slim fit style."
},
          {
            id:6,
  name: "Winter Jacket",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrPJ_3Kza1pNKNact1YItURsBqEfjS7b68wQ&sp",
  price: 2999,
  category: "Clothing",
  description: "Warm and stylish winter jacket perfect for cold weather."
},
            {
                id: 7,
                name: 'Programming Guide',
                category: 'books',
                price: 34.99,
                image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
                description: 'Complete guide to modern web development.'
            },
            {
                id: 8,
                name: 'Design Principles',
                category: 'books',
                price: 24.99,
                image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80',
                description: 'Learn the fundamentals of great design.'
            },
            {
                id: 9,
                name: 'JavaScript Cookbook',
                category: 'books',
                price: 39.99,
                image: "https://www.oreilly.com/library/cover/9781492055747/1200w630h/",
                description: 'Advanced JavaScript techniques and best practices.'
            },
           {
            id: 10,
  name: "Garden Tool Set",
  image: "https://nurserylive.com/cdn/shop/products/nurserylive-combo-packs-tools-basic-garden-tool-kit-gardening-tools-16968613363852.jpg?v=1634214058",
  price: 899,
  category: "Home",
  description: "Essential garden tools set with spade, rake, and pruning shears."
},
            {
                id: 11,
                name: 'Indoor Plant',
                category: 'home',
                price: 15.99,
                image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
                description: 'Beautiful indoor plant to brighten your home.'
            },
            {
                id: 12,
                name: 'LED Desk Lamp',
                category: 'home',
                price: 29.99,
                image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80',
                description: 'Adjustable LED desk lamp with multiple brightness levels.'
            }
        ];
    }

    filterByCategory(category) {
        this.currentCategory = category;
        this.applyFiltersAndSort();
    }

    sortByPrice(sortType) {
        this.currentSort = sortType;
        this.applyFiltersAndSort();
    }

    applyFiltersAndSort() {
        let filtered = [...this.products];

        if (this.currentCategory !== 'all') {
            filtered = filtered.filter(product => product.category === this.currentCategory);
        }

        switch (this.currentSort) {
            case 'low-high':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'high-low':
                filtered.sort((a, b) => b.price - a.price);
                break;
            default:
                break;
        }

        this.filteredProducts = filtered;
        this.renderProducts();
    }

    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        const noProducts = document.getElementById('noProducts');

        if (!productsGrid) {
            console.error('Products grid element not found');
            return;
        }

        if (this.filteredProducts.length === 0) {
            productsGrid.style.display = 'none';
            if (noProducts) noProducts.style.display = 'block';
            return;
        }

        productsGrid.style.display = 'grid';
        if (noProducts) noProducts.style.display = 'none';

        productsGrid.innerHTML = this.filteredProducts.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${this.escapeHtml(product.name)}" />
                </div>
                <div class="product-content">
                    <h3 class="product-title">${this.escapeHtml(product.name)}</h3>
                    <p class="product-category">${this.escapeHtml(product.category)}</p>
                    <p class="product-description">${this.escapeHtml(product.description)}</p>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="btn btn-primary add-to-cart" onclick="productStore.addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');

        const cards = productsGrid.querySelectorAll('.product-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in');
            }, index * 50);
        });

        this.updateProductCount();
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            this.showMessage(`${product.name} added to cart!`, 'success');
            
            const buttons = document.querySelectorAll('.add-to-cart');
            const button = Array.from(buttons).find(btn => 
                btn.getAttribute('onclick').includes(productId.toString())
            );
            
            if (button) {
                const originalText = button.textContent;
                button.textContent = 'Added!';
                button.disabled = true;
                button.style.backgroundColor = 'var(--success-color)';
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                    button.style.backgroundColor = '';
                }, 2000);
            }
        }
    }

    updateProductCount() {
        const count = this.filteredProducts.length;
        const total = this.products.length;
        
        let countDisplay = document.querySelector('.product-count');
        if (!countDisplay) {
            countDisplay = document.createElement('div');
            countDisplay.className = 'product-count';
            countDisplay.style.cssText = `
                text-align: center;
                margin: 1rem 0;
                color: var(--text-secondary);
                font-size: 0.9rem;
                background: var(--bg-card);
                padding: 0.5rem 1rem;
                border-radius: var(--border-radius);
                display: inline-block;
            `;
            
            const productsSection = document.querySelector('.products-section .container');
            if (productsSection) {
                const grid = document.getElementById('productsGrid');
                if (grid) {
                    productsSection.insertBefore(countDisplay, grid);
                }
            }
        }
        
        countDisplay.textContent = count === total ? 
            `Showing all ${total} products` : 
            `Showing ${count} of ${total} products`;
    }

    showMessage(message, type = 'info') {
        const existingMessage = document.querySelector('.product-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageEl = document.createElement('div');
        messageEl.className = `product-message product-message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            background: var(--${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'primary'}-color);
            color: white;
            border-radius: var(--border-radius);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            box-shadow: var(--shadow-lg);
        `;

        document.body.appendChild(messageEl);

        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => messageEl.remove(), 300);
            }
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, checking for products grid...');
    if (document.getElementById('productsGrid')) {
        console.log('Products grid found, initializing store...');
        window.productStore = new ProductStore();
    } else {
        console.log('Products grid not found');
    }
});

const style = document.createElement('style');
style.textContent = `
    .product-card {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
    }
    
    .product-card.fade-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .add-to-cart {
        width: 100%;
        margin-top: 1rem;
        transition: all 0.3s ease;
    }
    
    .add-to-cart:disabled {
        cursor: not-allowed;
        opacity: 0.8;
    }
    
    .product-description {
        color: var(--text-secondary);
        font-size: 0.9rem;
        margin-bottom: 1rem;
        line-height: 1.5;
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(20px);
        }
    }
`;
document.head.appendChild(style);
