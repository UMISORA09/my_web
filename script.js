document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Chuyển Tab
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');
            if (!targetId) return;
            
            navItems.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(tab => tab.classList.remove('active-tab'));
            
            item.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active-tab');
            }
            // Cuộn lên đầu trang khi chuyển tab trên mobile
            window.scrollTo(0, 0);
        });
    });
    
    // 2. Hiệu ứng 3D Tilt mượt mà (Chỉ Desktop)
    if (window.innerWidth > 992) {
        // Chỉ áp dụng cho các phần tử có class 'tilt-effect'
        const tiltElements = document.querySelectorAll('.tilt-effect');
        
        tiltElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                // Góc nghiêng (giảm xuống 8 cho mượt)
                const rotateX = ((y - centerY) / centerY) * -8;
                const rotateY = ((x - centerX) / centerX) * 8;
                
                // Thêm perspective lớn hơn để tạo chiều sâu
                el.style.transform = `perspective(2000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
            });
            
            el.addEventListener('mouseleave', () => {
                // Trả về vị trí cũ từ từ
                el.style.transform = 'perspective(2000px) rotateX(0) rotateY(0) scale(1)';
                el.style.transition = 'transform 0.5s ease';
            });
            
            el.addEventListener('mouseenter', () => {
                // Xóa transition khi chuột vào để di chuyển nhanh
                el.style.transition = 'none';
            });
        });
    }
});