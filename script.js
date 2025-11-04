function convertTemp(direction) {
  const c = parseFloat(document.getElementById("celsius").value);
  const f = parseFloat(document.getElementById("fahrenheit").value);

  if (direction === "CtoF" && !isNaN(c)) {
    document.getElementById("fahrenheit").value = (c * 9/5 + 32).toFixed(2);
  } else if (direction === "FtoC" && !isNaN(f)) {
    document.getElementById("celsius").value = ((f - 32) * 5/9).toFixed(2);
  }
}

function convertWeight(direction) {
  const kg = parseFloat(document.getElementById("kg").value);
  const lb = parseFloat(document.getElementById("lb").value);

  if (direction === "KgToLb" && !isNaN(kg)) {
    document.getElementById("lb").value = (kg * 2.20462).toFixed(2);
  } else if (direction === "LbToKg" && !isNaN(lb)) {
    document.getElementById("kg").value = (lb / 2.20462).toFixed(2);
  }
}

function convertDistance(direction) {
  const miles = parseFloat(document.getElementById("miles").value);
  const km = parseFloat(document.getElementById("km").value);

  if (direction === "MilesToKm" && !isNaN(miles)) {
    document.getElementById("km").value = (miles * 1.60934).toFixed(2);
  } else if (direction === "KmToMiles" && !isNaN(km)) {
    document.getElementById("miles").value = (km / 1.60934).toFixed(2);
  }
}

let btn1 = document.getElementById("btn1");
btn1.onmouseover = function op() {
  btn1.style.backgroundColor = "pink";
}
btn1.onmouseout = function lp() {
  btn1.style.backgroundColor = "green";
}

let btn2 = document.getElementById("btn2");
btn2.onmouseover = function op() {
  btn2.style.backgroundColor = "pink";
}
btn2.onmouseout = function lp() {
  btn2.style.backgroundColor = "green";
}
let btn3 = document.getElementById("btn3"); 
btn3.onmouseover = function op() {
  btn3.style.backgroundColor = "pink";
}
btn3.onmouseout = function lp() {
  btn3.style.backgroundColor = "green";
}