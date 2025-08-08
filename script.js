
let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        cartItems.innerHTML += `<p>${item.name} - R${item.price}</p>`;
        total += item.price;
    });
    document.getElementById('total').innerText = total;
}

function filterProducts(type) {
    document.querySelectorAll('.product').forEach(p => {
        p.style.display = (type === 'all' || p.classList.contains(type)) ? 'block' : 'none';
    });
}

function submitOrder(event) {
    event.preventDefault();
    alert("Order submitted! We will contact you soon.");
}

document.getElementById('search').addEventListener('input', function(e) {
    const searchText = e.target.value.toLowerCase();
    document.querySelectorAll('.product').forEach(p => {
        const productName = p.querySelector('h4').innerText.toLowerCase();
        p.style.display = productName.includes(searchText) ? 'block' : 'none';
    });
});
