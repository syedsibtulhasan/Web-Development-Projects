const CART_KEY = 'globaltaste_cart';

function getCart() {
  const raw = localStorage.getItem(CART_KEY);
  try {
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to parse cart:', e);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const countElem = document.getElementById('cart-count');
  if (countElem) {
    const totalItems = cart.reduce((sum, it) => sum + (it.qty || 1), 0);
    countElem.textContent = `Cart (${totalItems})`;
  }
}

function renderCart() {
  const cartElem = document.getElementById('cart');
  const totalElem = document.getElementById('total');
  if (!cartElem || !totalElem) return;
  const cart = getCart();
  cartElem.innerHTML = '';
  let total = 0;
  cart.forEach((it, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `${it.item} - ₹${it.price} × ${it.qty || 1} <button type="button" class="remove" data-index="${idx}">Remove</button>`;
    cartElem.appendChild(li);
    total += it.price * (it.qty || 1);
  });
  totalElem.innerText = `Total: ₹${total}`;
  updateCartCount();
}

function addToCart(item, price) {
  const cart = getCart();
  const found = cart.find(i => i.item === item);
  if (found) {
    found.qty = (found.qty || 1) + 1;
  } else {
    cart.push({ item, price, qty: 1 });
  }
  saveCart(cart);
  renderCart();
}

document.addEventListener('click', function (e) {
  if (e.target.matches('.remove')) {
    const idx = Number(e.target.dataset.index);
    const cart = getCart();
    if (!isNaN(idx)) {
      cart.splice(idx, 1);
      saveCart(cart);
      renderCart();
    }
  }
});

document.addEventListener('DOMContentLoaded', function () {
  renderCart();

  /* Reveal .dish-card elements when they enter the viewport */
  try {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.dish-card').forEach(el => observer.observe(el));
  } catch (e) {
    // IntersectionObserver not supported — fallback: add in-view immediately
    document.querySelectorAll('.dish-card').forEach(el => el.classList.add('in-view'));
  }
});
document.getElementById('reservation-form').addEventListener('submit', function(e){
    e.preventDefault(); // prevent actual form submission
    document.getElementById('reservation-success').style.display = 'block';
    this.reset(); // reset form fields
});
