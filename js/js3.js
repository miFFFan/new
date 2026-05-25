const menu = document.querySelector('.header__nav');
const burgerBtn = document.querySelector('.menu__burger');

burgerBtn.addEventListener('click', () => {
    menu.classList.toggle('menu--open');
});