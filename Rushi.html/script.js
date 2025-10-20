

document.addEventListener('DOMContentLoaded', () => {
    console.log('Fashion Store website loaded successfully!');
});

const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        alert('This item has been added to your cart!');
    });
});