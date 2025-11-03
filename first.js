var temp = prompt("temp is : ");
var temperature = Number(temp);
if (temp > 100) {
  alert("ohhhh it's to hoooooooootttt!!!!");
} else if (temp < 0) {
  alert("it's to cold!! we are frizing");
} else {
  alert("yesssssss thats we called good weather ");
}
//----------------------------------------------------
//----------------------------------------------------
var name = prompt("please Enter name: ");
if (name == "ALireza") {
  alert("Hello mr ALireza");
} else if (name == "Abbas") {
  alert("Hello Teacher");
} else {
  alert("Hello starngar");
}
//----------------------------------------------------
//----------------------------------------------------

var grade = 18;
var attendance = 30;
if (grade > 12 && attendance > 70) {
  alert("pass");
} else if (grade > 17 || attendance > 70) {
  alert("pass, your grade 18");
} else if (grade > 18 || attendance > 20) {
  alert("pass");
} else {
  alert("fall");
}
//----------------------------------------------------
//----------------------------------------------------
var number1 = Number(prompt("please Enter Number1 :"));
var number2 = Number(prompt("please Enter Number2 :"));
var operator = prompt("choose a operater(+,-,*,/)");
//We want the answer to be positive
//----------------------------------
if (operator == "+") {
  var sum = number1 + number2;
  console.log("Result:", sum);
}
//----------------------------------
else if (operator == "-") {
  var mines;
  if (number1 > number2) {
    mines = number1 - number2;
  } else {
    mines = number2 - number1;
  }
  console.log("Result:", mines);
}
//----------------------------------
else if (operator == "*") {
  var multiplication = number1 * number2;
  console.log("Result:", multiplication);
}
//----------------------------------
else if (operator == "/") {
  var division;
  if (number1 > number2) {
    if (number2 == 0) {
      console.log("Error: division by zero");
    } else {
      division = number1 / number2;
      console.log("Result:", division);
    }
  } else if (number2 > number1) {
    if (number1 == 0) {
      console.log("Error: division by zero");
    } else {
      division = number2 / number1;
      console.log("Result:", division);
    }
  } else {
    console.log("Result: 1");
  }
}
//----------------------------------
else {
  console.log("Invalid operator!");
}
