const buttons = document.querySelectorAll(".question-btn");

buttons.forEach(btn => {
  btn.addEventListener("click", function () {
   
    const question = btn.closest(".question");
    question.classList.toggle("show");


  });
});

