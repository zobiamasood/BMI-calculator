function bmiHandler() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    // Console me input values print karna
    console.log("Weight:", weight);
    console.log("Height:", height);

    weight = parseFloat(weight);
    height = parseFloat(height);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        console.log("Invalid input detected");
        document.getElementById("result").innerHTML = "⚠️ Please enter valid weight & height!";
        return;
    }

    let bmi = weight / (height * height);

    // Console me calculated BMI print karna
    console.log("Calculated BMI:", bmi);

    // BMI Category
    let category = "";
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal weight";
    } else if (bmi >= 25 && bmi < 29.9) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    // Result show karna (without 'Category:' text)
    document.getElementById("result").innerHTML =
     ` Your BMI is <b>${bmi.toFixed(2)}</b> <br> ${category}`;

}
