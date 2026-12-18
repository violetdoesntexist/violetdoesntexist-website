// Improved Oneko: https://oneko.dhrv.pw/

import { createOneko } from "https://oneko.dhrv.pw/oneko.js";

const toggleButton = document.getElementById("oneko-toggle");
const catOptions = {
  skin: "Classic",
  bubbleEnabled: false,
  meow: false,
  pettable: true,
  grabbable: true,
  seasonal: true,
};

const isMobileOrTouch = window.matchMedia("(max-width: 500px), (hover: none)").matches;

if (!isMobileOrTouch) {
  let cat = createOneko(catOptions);
  let isEnabled = true;

  if (toggleButton) {
    toggleButton.hidden = false;
    toggleButton.addEventListener("click", function () {
      if (isEnabled) {
        cat.destroy();
      } else {
        cat = createOneko(catOptions);
      }

      isEnabled = !isEnabled;
      toggleButton.textContent = isEnabled ? "Disable oneko" : "Enable oneko";
      toggleButton.classList.toggle("oneko-disabled", !isEnabled);
    });
  }
}
