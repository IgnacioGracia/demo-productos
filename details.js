const productDetailElement = document.querySelector('#productDetails');
const selectedProduct = JSON.parse(localStorage.getItem('selectedProduct'));
productDetailElement.textContent = JSON.stringify(selectedProduct,null,2);