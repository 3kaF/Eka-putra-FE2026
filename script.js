const modetoggle = document.querySelector("#modetoggle");

modetoggle.addEventListener("click", function () {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    modetoggle.textContent = "Mode Gelap";
  } else {
    modetoggle.textContent = "Mode Terang";
  }
});