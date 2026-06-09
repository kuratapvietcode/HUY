window.addEventListener("scroll", function () {
    const elements = document.querySelectorAll('.effect');
    elements.forEach(element => {
        const position = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (position < screenPosition) {
            element.classList.add('show');
            function showMessage() {
                const message = document.getElementById('message');
                message.style.display = 'block';
                message.textContent = 'em đẹp như vầng trăng sáng em tựa như ánh biển đại dương .Kể từ đôi mắt ấy nhìn về hướng tôi , khoẳng khắc ấy tim tôi như ngừng lại .Khi em thốt ra câu nói ây thì tôi chỉ biết miểm cười rồi nhẹ nhàng đáp EM IM MẸ CÁI MỒM VÀO!';
            }
        }
    });
});
