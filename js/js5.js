const tabLinks = document.querySelectorAll('.tablinks');
const tabContents = document.querySelectorAll('.tabcontent');

tabLinks.forEach((link) => {
    link.addEventListener('click', openTabs);
});

function openTabs(evt) {
    const btnTarget = evt.currentTarget;
    const day = btnTarget.dataset.day;

    tabLinks.forEach((link) => {
        link.classList.remove('tablinks-active');
    });

    tabContents.forEach((content) => {
        content.classList.remove('tabcontent-active');
    });

    btnTarget.classList.add('tablinks-active');

    document.querySelector(`#${day}`).classList.add('tabcontent-active');
}