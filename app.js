const contents = document.querySelectorAll('.content');
const navItems = document.querySelectorAll('nav li');

navItems.forEach((item, idx) => {
  item.addEventListener('click', () => {
    // Tüm içerikleri ve butonları temizle
    contents.forEach(c => c.classList.remove('show'));
    navItems.forEach(n => n.classList.remove('active'));

    // Seçilen içerik ve butonu aktif yap
    contents[idx].classList.add('show');
    item.classList.add('active');
  });
});
