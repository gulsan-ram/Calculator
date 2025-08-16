const display = document.getElementById("display");

function appendValue(val, btn) {
  display.value += val;
  glow(btn);
}

function clearDisplay(btn) {
  display.value = "";
  glow(btn);
}

function deleteLast(btn) {
  display.value = display.value.slice(0, -1);
  glow(btn);
}

function calculate(btn) {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
  glow(btn);
}

function glow(button) {
  button.classList.add("glow");
  setTimeout(() => {
    button.classList.remove("glow");
  }, 200);
}
