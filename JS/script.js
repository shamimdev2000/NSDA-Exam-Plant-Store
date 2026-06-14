setInterval(() => {
  const now = new Date();
  console.log(now.toLocaleString());
}, 1000);
function updateClock() {
    const now = new Date();
    const dateTimeString = now.toLocaleString(); 
    document.getElementById('live-clock').textContent = dateTimeString;
}

setInterval(updateClock, 1000);
updateClock();


document.addEventListener('DOMContentLoaded', function() {
    const priceDisplay = document.getElementById('display-price');
    const basePrice = parseFloat(priceDisplay.getAttribute('data-base-price'));
    const checkboxes = document.querySelectorAll('.addon-checkbox');
    const addToCartBtn = document.getElementById('add-to-cart-btn');

    // Function to calculate and update total dynamic price
    function updatePrice() {
        let totalPrice = basePrice;
        
        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                totalPrice += parseFloat(checkbox.getAttribute('data-price'));
            }
        });
        
        priceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
    }

    // Listen for checkbox state changes
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updatePrice);
    });

    // Handle Cart Submission
    addToCartBtn.addEventListener('click', function() {
        // Collect selected items
        const selectedAddons = [];
        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                selectedAddons.push(checkbox.id.replace('addon-', ''));
            }
        });

        // Feedback / Action (Can be routed to your e-commerce framework cart)
        alert(`Added to cart!\nBase Item: Monstera Deliciosa\nAdd-ons: ${selectedAddons.length ? selectedAddons.join(', ') : 'None'}\nTotal Paid: ${priceDisplay.textContent}`);
    });
});