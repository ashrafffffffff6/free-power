// Search functionality
document.querySelector('.search-box input')?.addEventListener('input', function() {
    // In a real application, this would search through products
    console.log('Search query:', this.value);
});

// Product details functionality
document.querySelectorAll('.product-actions .btn').forEach(button => {
    if (button.textContent.includes('التفاصيل')) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productName = this.closest('.product-card').querySelector('h3').textContent;
            alert(`تفاصيل المنتج: ${productName}\n\nسيتم عرض المزيد من التفاصيل عن هذا المنتج في صفحة مستقلة.`);
        });
    }
});