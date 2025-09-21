function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => sec.classList.add('hidden'));
    document.getElementById(sectionId).classList.remove('hidden');
}

function loadProducts() {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    for (let i = 1; i <= 35; i++) {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="https://via.placeholder.com/180x150?text=Product+${i}" alt="Product ${i}">
            <h4>Fashion Product ${i}</h4>
            <button>Add to Cart</button>
        `;
        productGrid.appendChild(productCard);
    }
}

window.onload = function () {
    showSection('home');
    loadProducts();
};
