"use strict";

//Bill
const billInput = document.querySelector(".redi");

console.log(billInput);

//bottons
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const custom = document.querySelector(".custom");
console.log(btn1, btn2, btn3, btn4, custom);

//No of people

const noOfPersons = document.querySelector(".pp");
console.log(noOfPersons);

//Amounts

const tipAmount = document.querySelector(".tipAmount");
const totalAmount = document.querySelector(".totalAmount");
console.log(tipAmount, totalAmount);

//Reset botton

const resetBtn = document.querySelector(".resetbtn");
console.log(resetBtn);

// function for Btn1

function handleClickForBtn1() {
  console.log("clicked");
  const billAmount = Number(billInput.value);
  const calculation = billAmount * 0.05;

  const people = noOfPersons.value;
  console.log(people);

  console.log(calculation);

  tipAmount.textContent = calculation / Number(people);

  console.log(billAmount);

  const total = (billAmount + calculation) / Number(people);
  totalAmount.textContent = total;
}

btn1.addEventListener("click", handleClickForBtn1);

//function for Btn2

function handleClickForBtn2() {
  console.log("clicked btn2");
  const billAmount = Number(billInput.value);
  const calculation = (billAmount * 10) / 100;

  const people = noOfPersons.value;
  console.log(calculation);

  tipAmount.textContent = calculation / Number(people);
  console.log(billAmount);

  const total = (billAmount + calculation) / Number(people);
  totalAmount.textContent = total;
}
btn2.addEventListener("click", handleClickForBtn2);

//function for Btn3

function handleClickForBtn3() {
  console.log("clicked btn3");
  const billAmount = Number(billInput.value);
  const calculation = (billAmount * 15) / 100;

  const people = noOfPersons.value;

  tipAmount.textContent = calculation / Number(people);

  const total = (billAmount + calculation) / Number(people);
  totalAmount.textContent = total;
}

btn3.addEventListener("click", handleClickForBtn3);

//function for Btn4

function handleClickForBtn4() {
  console.log("clicked btn4");
  const billAmount = Number(billInput.value);
  const calculation = (billAmount * 25) / 100;

  const people = noOfPersons.value;

  tipAmount.textContent = calculation / Number(people);

  const total = (billAmount + calculation) / Number(people);
  totalAmount.textContent = total;
}
btn4.addEventListener("click", handleClickForBtn4);

//function for Btn5
function handleClickForBtn5() {
  console.log("clicked btn5");
  const billAmount = Number(billInput.value);
  const calculation = (billAmount * 50) / 100;

  const people = noOfPersons.value;

  tipAmount.textContent = calculation / Number(people);

  const total = (billAmount + calculation) / Number(people);
  totalAmount.textContent = total;
}
btn5.addEventListener("click", handleClickForBtn5);

//function for Custom

function handleCustomInput() {
  console.log("user is typing");

  const userCustom = Number(custom.value);
  const billAmount = Number(billInput.value);
  const calculation = (userCustom * billAmount) / 100;

  const people = Number(noOfPersons.value);
  tipAmount.textContent = calculation / Number(people);

  const total = (billAmount + calculation) / people;
  totalAmount.textContent = total;
}

custom.addEventListener("input", handleCustomInput);

function handleReset() {
  tipAmount.textContent = "$0.00";

  totalAmount.textContent = "$0.00";
  billInput.value = "";
  noOfPersons.value = "";
}

resetBtn.addEventListener("click", handleReset);
