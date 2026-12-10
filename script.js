(function () {
  "use strict";

  var button = document.getElementById("greetButton");
  var output = document.getElementById("output");
  var clicks = 0;

  if (!button || !output) {
    return;
  }

  button.addEventListener("click", function () {
    clicks += 1;
    output.textContent =
      "Button clicked " + clicks + (clicks === 1 ? " time." : " times.");
  });
})();
