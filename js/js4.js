

const accordeonQuestions = document.querySelectorAll('.accordeon__qustion');

accordeonQuestions.forEach((accordeonQuestion) => {
    accordeonQuestion.addEventListener('click', function() {
        const clickedAnswer = accordeonQuestion.parentElement.querySelector('.accordeon__answer');

        accordeonQuestion.classList.toggle('accordeon__qustion--active');
        clickedAnswer.classList.toggle('accordeon__answervisible');

        if (clickedAnswer.classList.contains('accordeon__answervisible')) {
            clickedAnswer.style.maxHeight = clickedAnswer.scrollHeight + 'px';
        } else {
            clickedAnswer.style.maxHeight = null;
        }
    });
});
const firstAnswer = document.querySelector('.accordeon__answervisible');
if (firstAnswer) {
    firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
}