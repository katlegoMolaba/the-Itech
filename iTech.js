const products = [
      { name: "iPhone 11 (64GB, Red)", price: 6500, img: "https://via.placeholder.com/280x200?text=iPhone+11+Red" },
      { name: "iPhone 12 (128GB, Blue)", price: 7200, img: "https://via.placeholder.com/280x200?text=iPhone+12+Blue" },
      { name: "iPhone 13 (256GB, Black)", price: 7800, img: "https://via.placeholder.com/280x200?text=iPhone+13+Black" },
      { name: "iPhone 14 (256GB, White)", price: 8500, img: "https://via.placeholder.com/280x200?text=iPhone+14+White" },
      { name: "iPhone 15 (512GB, Silver)", price: 9200, img: "https://via.placeholder.com/280x200?text=iPhone+15+Silver" },
      { name: "Samsung Galaxy S21", price: 5800, img: "https://via.placeholder.com/280x200?text=Samsung+Galaxy+S21" },
      { name: "Huawei P30", price: 4200, img: "https://via.placeholder.com/280x200?text=Huawei+P30" }
    ];

    const productsGrid = document.querySelector('.products-grid');

    products.forEach(product => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'listitem');

      card.innerHTML = `
        <img src="${product.img}" alt="${product.name}" />
        <div class="product-info">
          <h4>${product.name}</h4>
          <p>R${product.price.toLocaleString()}</p>
        </div>
      `;

      card.addEventListener('click', () => {
        alert('Thanks for showing interest! Message us on WhatsApp to place your order.');
      });

      productsGrid.appendChild(card);
    });