let returnScreen = "q1";

function goTo(screenId) {
  const screens = document.querySelectorAll(".screen");

  screens.forEach(function(screen) {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
}

function loadingGoTo(nextScreen) {
  goTo("loading");

  setTimeout(function() {
    goTo(nextScreen);
  }, 1700);
}

function danger(backTo) {
  returnScreen = backTo;
  goTo("danger");

  setTimeout(function() {
    goTo(returnScreen);
  }, 2200);
}