
const tooltips = document.querySelectorAll('.tooltip');

tooltips.forEach((tooltip) => {
    tooltip.addEventListener('mouseover', onTooltipShow);
    tooltip.addEventListener('mouseleave', onTooltipHide);
});

function onTooltipShow(evt) {
    evt.currentTarget.classList.add('tooltip-animated');
}

function onTooltipHide(evt) {
    evt.currentTarget.classList.remove('tooltip-animated');
}