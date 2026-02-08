        const products = [
            {
                id: 1,
                title: "تی‌شرت نخی ممتاز",
                category: "مردانه",
                price: 59.99,
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 2,
                title: "لباس ابریشمی ",
                category: "زنانه",
                price: 189.99,
                image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 3,
                title: "کیف کراس بادی چرمی",
                category: "اکسسوری",
                price: 129.99,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 4,
                title: "ژاکت جین کلاسیک",
                category: "مردانه",
                price: 99.99,
                image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 5,
                title: "شلوار صورتی",
                category: "زنانه",
                price: 79.99,
                image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 6,
                title: "ساعت مینیمالیستی",
                category: "اکسسوری",
                price: 249.99,
                image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 7,
                title: "ژاکت پشمی ترکیبی",
                category: "مردانه",
                price: 119.99,
                image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 8,
                title: "شلوار کمر بلند",
                category: "زنانه",
                price: 89.99,
                image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 9,
                title: "عینک آفتابی مدل قدیم",
                category: "اکسسوری",
                price: 89.99,
                image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 10,
                title: "پیراهن پولو غیررسمی",
                category: "مردانه",
                price: 69.99,
                image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 11,
                title: "طراح بلیزر",
                category: "زنانه",
                price: 159.99,
                image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 12,
                title: "کوله پشتی ممتاز",
                category: "اکسسوری",
                price: 149.99,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            }
        ];

        let cart = [];
        let currentPaymentMethod = 'credit';

        function renderProducts(productsToRender = products) {
            const grid = document.getElementById('productGrid');
            grid.innerHTML = productsToRender.map(product => `
                <div class="product-card" data-category="${product.category}">
                    <img src="${product.image}" alt="${product.title}" class="product-image">
                    <div class="product-info">
                        <h3 class="product-title">${product.title}</h3>
                        <p class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                        <div class="product-price">$${product.price}</div>
                        <button class="add-to-cart" onclick="addToCart(${product.id})">افزودن به سبد خرید</button>
                    </div>
                </div>
            `).join('');
        }

        function filterProducts(category) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');

            const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
            renderProducts(filteredProducts);
        }

        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            updateCartCount();
            renderCart();
            
            const button = event.target;
            const originalText = button.textContent;
            button.textContent = '✓ افزوده شد!';
            button.style.background = '#34C759';
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '#000';
            }, 1000);
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCartCount();
            renderCart();
        }

        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCartCount();
                    renderCart();
                }
            }
        }

        function updateCartCount() {
            const count = cart.reduce((total, item) => total + item.quantity, 0);
            document.getElementById('cartCount').textContent = count;
        }

        function renderCart() {
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');

            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <div class="empty-cart-icon">🛒</div>
                        <p>Your cart is empty</p>
                    </div>
                `;
                cartTotal.style.display = 'none';
                return;
            }

            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">${(item.price * item.quantity).toFixed(2)}</div>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                </div>
            `).join('');

            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            document.getElementById('totalPrice').textContent = `مجموع: ${total.toFixed(2)}`;
            document.getElementById('checkoutTotal').textContent = `مجموع: ${total.toFixed(2)}`;
            cartTotal.style.display = 'block';
        }

        function toggleCart() {
            const modal = document.getElementById('cartModal');
            if (modal.style.display === 'block') {
                modal.classList.remove('active');
                setTimeout(() => {
                    modal.style.display = 'none';
                }, 400);
            } else {
                modal.style.display = 'block';
                setTimeout(() => modal.classList.add('active'), 10);
            }
            
            hideCheckout();
        }

        function showCheckout() {
            if (cart.length === 0) return;
            
            document.getElementById('cartItems').style.display = 'none';
            document.getElementById('cartTotal').style.display = 'none';
            document.getElementById('checkoutForm').classList.add('active');
        }

        function hideCheckout() {
            document.getElementById('cartItems').style.display = 'block';
            document.getElementById('cartTotal').style.display = 'block';
            document.getElementById('checkoutForm').classList.remove('active');
        }

        function selectPayment(method) {
            currentPaymentMethod = method;
            document.querySelectorAll('.payment-method').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            const creditCardForm = document.getElementById('creditCardForm');
            if (method === 'credit') {
                creditCardForm.style.display = 'block';
            } else {
                creditCardForm.style.display = 'none';
            }
        }

        function processOrder(event) {
            event.preventDefault();
            
            if (cart.length === 0) return;
            
            const formData = new FormData(event.target);
            const orderData = {
                items: cart,
                total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
                customer: {
                    name: formData.get('fullName'),
                    email: formData.get('email'),
                    phone: formData.get('phone')
                },
                shipping: {
                    address: formData.get('address'),
                    city: formData.get('city'),
                    zipCode: formData.get('zipCode'),
                    country: formData.get('country')
                },
                payment: {
                    method: currentPaymentMethod
                }
            };
            
            const placeOrderBtn = document.querySelector('.place-order-btn');
            placeOrderBtn.textContent = '🔄 در حال انجام...';
            placeOrderBtn.disabled = true;
            
            setTimeout(() => {
                alert(`🎉 سفارش با موفقیت انجام شد!\n\nجزییات سفارش:\n- تعداد: ${cart.length}\n- مجموع: ${orderData.total.toFixed(2)}\n- دریافت کننده: ${orderData.customer.name}\n\nممنون از خریدتون`);
                
                cart = [];
                updateCartCount();
                renderCart();
                toggleCart();
                event.target.reset();
                
                placeOrderBtn.textContent = '🚀 ثبت سفارش';
                placeOrderBtn.disabled = false;
            }, 2000);
        }

        document.addEventListener('DOMContentLoaded', function() {
            const cardNumberInput = document.getElementById('cardNumber');
            const expiryInput = document.getElementById('expiryDate');
            const cvvInput = document.getElementById('cvv');
            
            if (cardNumberInput) {
                cardNumberInput.addEventListener('input', function(e) {
                    let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
                    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
                    e.target.value = formattedValue;
                });
            }
            
            if (expiryInput) {
                expiryInput.addEventListener('input', function(e) {
                    let value = e.target.value.replace(/\D/g, '');
                    if (value.length >= 2) {
                        value = value.substring(0,2) + '/' + value.substring(2,4);
                    }
                    e.target.value = value;
                });
            }
            
            if (cvvInput) {
                cvvInput.addEventListener('input', function(e) {
                    e.target.value = e.target.value.replace(/[^0-9]/g, '').substring(0,4);
                });
            }
        });

        document.getElementById('cartModal').addEventListener('click', function(e) {
            if (e.target === this) {
                toggleCart();
            }
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        document.addEventListener('DOMContentLoaded', function() {
            renderProducts();
            updateCartCount();
        });