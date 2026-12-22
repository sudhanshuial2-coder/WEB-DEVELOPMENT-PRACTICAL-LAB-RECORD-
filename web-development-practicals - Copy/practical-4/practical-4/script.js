function add() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    var sum = a + b;
    document.getElementById("result").innerHTML = "Result: " + sum;
}

function subtract() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    var diff = a - b;
    document.getElementById("result").innerHTML = "Result: " + diff;
}

function multiply() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    var prod = a * b;
    document.getElementById("result").innerHTML = "Result: " + prod;
}

function divide() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);

    if (b === 0) {
        document.getElementById("result").innerHTML = "Result: Cannot divide by zero";
    } else {
        var div = a / b;
        document.getElementById("result").innerHTML = "Result: " + div;
    }
}