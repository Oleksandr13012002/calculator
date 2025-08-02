const display = document.getElementById('display');

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
      const result = eval(display.value);
      if (result === Infinity || result === -Infinity || isNaN(result)) {
        display.value = 'Помилка';
      } else {
        display.value = result;
      }
    } catch {
      display.value = 'Помилка';
    }
  }
