var num1 = "";
var num2 = "";
var op = "";
var typingSecond = false;

var disp = document.getElementById("myDisplay");

function pressNum(n) {
  if (typingSecond === false) {
    num1 = num1 + n;
    disp.innerText = num1;
  } else {
    num2 = num2 + n;
    disp.innerText = num2;
  }
}

function pressOp(o) {
  if (num1 === "") return;
  op = o;
  typingSecond = true;
  disp.innerText = o;
}

function pressDot() {
  if (typingSecond === false) {
    if (num1.indexOf(".") === -1) {
      num1 = num1 + ".";
      disp.innerText = num1;
    }
  } else {
    if (num2.indexOf(".") === -1) {
      num2 = num2 + ".";
      disp.innerText = num2;
    }
  }
}

function pressEquals() {
  if (num1 === "" || num2 === "" || op === "") return;
  var a = parseFloat(num1);
  var b = parseFloat(num2);
  var result = 0;
  if (op === "+") { result = a + b; }
  if (op === "-") { result = a - b; }
  if (op === "*") { result = a * b; }
  if (op === "/") {
    if (b === 0) { disp.innerText = "Error"; resetAll(); return; }
    result = a / b;
  }
  disp.innerText = result;
  resetAll();
}

function resetAll() {
  num1 = "";
  num2 = "";
  op = "";
  typingSecond = false;
}

function pressClear() {
  resetAll();
  disp.innerText = "0";
}