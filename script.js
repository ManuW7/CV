const higherEducationCardsDiv = document.querySelector(".higherEducationCards");
const aboutMeDiv = document.querySelector(".aboutMeDiv");
const infoAboutMe = document.querySelector(".infoAboutMe");

higherEducationCardsDiv.addEventListener("click", function (event) {
  target_div = event.target.closest(".educationCard");
  target_div.classList.toggle("expanded");
});

aboutMeDiv.addEventListener("click", function () {
  infoAboutMe.classList.toggle("infoOpened");
  aboutMeDiv.classList.toggle("active");
});
