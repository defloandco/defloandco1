(function () {
  function applyImageInputHints() {
    var srcInputs = document.querySelectorAll('tr.dynamic-images td.field-src input');
    srcInputs.forEach(function (input) {
      input.placeholder = "https://...";
      input.setAttribute("spellcheck", "false");
      input.autocomplete = "off";
    });

    var sortInputs = document.querySelectorAll('tr.dynamic-images td.field-sort_order input');
    sortInputs.forEach(function (input, index) {
      if (!input.value) {
        input.value = String(index);
      }
      input.min = "0";
      input.step = "1";
      input.style.maxWidth = "80px";
    });
  }

  document.addEventListener("DOMContentLoaded", applyImageInputHints);
})();
