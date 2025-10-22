let tableContent = '';
let allProducts = [];
const productsTableElem = document.querySelector('#productsTable');

const goToProductDetails = (productId) => {
    const selectedProduct = allProducts.find(p => p.id === productId);

    if (selectedProduct) {
        localStorage.setItem('selectedProduct', JSON.stringify(selectedProduct));
        window.location.href = 'product-detail.html';
    }
};

fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(products => {
    allProducts = products; 
    
    products.forEach(product => {
      tableContent += `
        <tr>
          <td onclick="goToProductDetails(${product.id})" style="cursor: pointer;">
            ${product.title}
          </td>
          <td>$${product.price}</td>
          <td>
            <img src="${product.image}" alt="${product.title}" style="width: 50px;">
          </td>
        </tr>`;
    });

    productsTableElem.innerHTML = tableContent;
  })
  .catch(error => {
    console.error('¡Error al cargar los productos!', error);
  });