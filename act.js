function toggleMenu(){
  document.querySelector('.nav').classList.toggle('show');
}
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
  question.addEventListener("click", () => {

    faqQuestions.forEach(q => {
      if (q !== question) {
        q.classList.remove("active");
        q.nextElementSibling.style.display = "none";
      }
    });

    question.classList.toggle("active");

    const answer = question.nextElementSibling;
    if (question.classList.contains("active")) {
      answer.style.display = "block";
    } else {
      answer.style.display = "none";
    }
  });
});
