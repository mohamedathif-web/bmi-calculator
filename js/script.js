function requirement() {
    let userWeight = document.getElementById("weight").value;
    let userHeight = document.getElementById("height").value;
    if (userWeight == "") {
        alert("please fill the weight section");
    }
    if (userHeight == "") {
        alert("please fill the height section");
    }
};
function numbersOnly(event) {
    let a = event.key;
    if ((a < "0" || a > "9") && a !== "Backspace") {
        event.preventDefault();
    }
};
function inputValidation() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;
    if (weight.length <= 1) {
        alert("please type a valid weight");
    }
    if (height.length <= 1) {
        alert("please type a valid height");
    }
};
function inputCalculation() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;
    let conversion = height / 100;
    let bmivalue = weight / (conversion * conversion);
    let bmi = bmivalue.toFixed(1);
    document.getElementById("value").textContent = bmi;
    if (bmi < 18) {
        type = "UNDERWEIGHT";
    }
    else if (bmi >= 18 && bmi <= 24) {
        type = "NORMAL WEIGHT";
    }
    else if (bmi >= 24 && bmi <= 30) {
        type = "OVERWEIGHT";
    }
    else {
        type = "OBESITY";
    }
    document.getElementById("result").textContent = type;
};
