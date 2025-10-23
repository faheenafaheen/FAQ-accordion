const faqQuestion = document.querySelectorAll('.faq-question');
console.log(faqQuestion)

faqQuestion.forEach(question => {
  const button = question.querySelector('img'); //plus/minus image
  const answer = question.nextElementSibling; //<p>
  //  console.log(button)

  button.addEventListener('click', () => {
    const isActive = answer.classList.toggle('active');

    if (isActive) {
      button.src = "assets/images/icon-minus.svg";
    }
    else {
      button.src = "assets/images/icon-plus.svg"
    }
  })

})