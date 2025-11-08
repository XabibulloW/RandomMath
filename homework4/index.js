// // 6 ====================================================
// function checkPassword() {
//     // Parolni olish
//     let password = document.getElementById('password').value;
    
//     // To'g'ri parol
//     let correctPassword = '12345';
    
//     // Natijani ko'rsatish joyi
//     let message = document.getElementById('message');
    
//     // Tekshirish
//     if (password === correctPassword) {
//         message.textContent = 'Доступ разрешен!';
//     } else {
//         message.textContent = 'Доступ запрещен!';
//     }
// }

// // 1-5

// // VAZIFA 1: Salom berish ==============================================

// function sayHello() {
//     console.log('Hello, world!');
// }

// sayHello();
// sayHello();
// sayHello();


// // VAZIFA 2: Ismga salom ============================================

// function greet(name) {
//     console.log('Hello, ' + name + '!');
// }

// greet('Ali');
// greet('Madina');
// greet('Sardor');

// // VAZIFA 3: RAQAM SUMMASI ===========================================

// function add() {
//     let a = Number(prompt('Enter first number:'));
//     let b = Number(prompt('Enter second number:'));
//     alert("Sum: " + (a + b));
// }

// add();

// // VAZIFA 4: > 0 < ==========================================

// function CheckNumber(num) {
//     let number = Number(prompt('Enter a number:'));

//     if (number < 0) {
//         alert('Negative');
//     } else if(number === 0) {
//         alert("It's Zero");
//     } else {
//         alert('Positive');
//     }
// }
// CheckNumber();

// // VAZIFA 5: CountLength =========================================

// function countLength(text) {
//     console.log(text.length);
// }

// countLength('JavaScript');
// countLength('Python');

// // VAZIFA 7: SON KVADRATI =====================================

// function square(num) {
//     raqam = prompt('Enter a number: ');
//     console.log(raqam * raqam);
// }
// square();

// // VAZIFA 8: ADULT OR KID ============================================

// function checkAge(age) {
//     let yosh = Number(prompt('Enter your age:'));

//     if (yosh >= 18) {
//         alert('You are an adult');
//     } else {
//         alert('You are a kid');
//     }
// }
// checkAge();

// // VAZIFA 9: AVERAGE OF NUM ===============================

// function average(a,b,c) {
//     let q = Number(prompt('Enter first number:'));
//     let w = Number(prompt('Enter second number:'));
//     let e = Number(prompt('Enter third number:'));

//     console.log((q + w + e) / 3);
//     alert('Avg is ' + (q + w + e) / 3);
// }
// average();



// NEXT LESSON ============================================================================


// // FUNCTION EXPRESSION ==============================
// // 1
// let greet = function() {
//     console.log('Hello, World');
// }
// greet();

// // 2
// let something = function() {
//     let age = Number(prompt('Enter you age:'));

//     if (age >= 18) {
//         console.log('You are an adult.');
//     } else {
//         console.log('You are kid.')
//     }

//     return age;
// }
// let something2 = something;
// console.log(something2);
// // something();

// // ARROW FUNCTION =====================================================
// console.log('');

// let box = () => {
//     console.log('Hello, World');
// }
// box();

// let TestChecker = (ball) => {
//     // let ball = Number(prompt('Enter your test ball:'));
//     let baho;
//     if (ball >= 80) {
//         console.log('Your mark is 5');
//         baho = 5;
//     } else if (ball >= 50) {
//         // console.log('Your mark is 3-4');
//         baho = 3;
//     } else {
//         // console.log('Your mark is 2');
//         baho = 2;
//     }

//     return baho;
// }


// let baho = TestChecker(90);
// console.log(`Bahoiz ${baho}`);

// // return ======================================================

// function calculator(a, b){
//     // console.log(a + b);
//     let result = a + b;
//     return result;
// }

// let fg = calculator(2, 4);
// console.log(fg * 6);

// // Change color of btn

// let btnOne = document.getElementById('colorBTN');

// colorBTN.onclick = () => {
//     colorBTN.style.background = `blue`;
//     colorBTN.style.color = `white`;
// }

// PRACTICE PART =======================================
// 1
// sum = (a,b) => {
//     let q = Number(prompt('Enter first number:'));
//     let w = Number(prompt('Enter second number'));

//     alert(q + w);
//     console.log(q + w);
// }
// sum();

// // 2
// greet = () => {
//     let name = prompt('Enter your name:');

//     console.log(`Hello ${name} !`);
//     alert(`Hello ${name} !`);
// }
// greet();

// // 3
// double = (num) => {
//     let son = Number(prompt('Enter a random number: '));

//     alert(`Double of this number is ${son + son}`);
//     console.log(son + son);
// }
// double();

// 4
// isEven = (raqam) => {
//     // let raqam = Number(prompt('Raqam kiriting: '));

//     if (raqam % 2 === 0) {
//         // console.log('Sizning raqamingiz juft');
//         // alert('Sizning raqamingiz juft');
//         return true;
//     } else {
//         // console.log('Sizning raqamingiz toq');
//         // alert('Sizning raqamingiz toq');
//         return false;
//     }
// }

// let son1 = prompt("SON:");

// if (isEven(son1)){
//     console.log("Juft");
// } else {
//     console.log("Toq");
// }

// TRANSLATE LANG =============================================================

// let translate = document.getElementById(`lang`);

// translate.onclick = () => {
//     translate.textContent = "Language";
// }
// Til();

// BODY BG-COLOR CHANGE ========================================================

// let changeBody = document.querySelector(`body`);
// let colorBd = document.getElementById(`colorChange`);

// colorBd.onclick = () => {
//     changeBody.style.background = `red`;
// }

// // MINI CALCULATOR (ADD, SUB, MUL, DIV) ==================================================

// let choose = prompt('choose a way (add, sub, mul, div)');

// if (choose === 'add') {
//     let a = Number(prompt('Enter first number; '));
//     let b = Number(prompt('Enter second number; '));

//     alert(a + b);
//     console.log(a + b);
// } else if (choose === 'sub') {
//     let a = Number(prompt('Enter first number; '));
//     let b = Number(prompt('Enter second number; '));

//     alert(a - b);
//     console.log(a - b);
// } else if (choose === 'mul') {
//     let a = Number(prompt('Enter first number; '));
//     let b = Number(prompt('Enter second number; '));

//     alert(a * b);
//     console.log(a * b);
// } else if (choose === 'div') {
//     let a = Number(prompt('Enter first number; '));
//     let b = Number(prompt('Enter second number; '));

//     alert(a / b);
//     console.log(a / b);
// } else {
//     alert('Something went wrong :( , Pls retry')
//     console.log('ERROR');
// }


// let rang = prompt();
// const body = document.querySelector("body");

// body.style.background = rang;

// function add(a, b){
//     return a + b;
// }

// console.log(add(34, 12) + 10);

// let add = (a, b, amal) => {
//     if (amal === "add") {
//         return a + b;
//     } 
// }
// console.log(add1(2, 4, "add"));

// let sub = (a, b, amal) => {
//     if (amal === 'sub') {
//         return a - b;
//     }
// }
// console.log(sub(10, 5, 'sub'));

// let mul = (a, b, amal) => {
//     if (amal === 'mul') {
//         return a * b;
//     }
// }
// console.log(mul(10, 5, 'mul'));

// let div = (a, b, amal) => {
//     if (amal === 'div') {
//         return a / b;
//     }
// }
// console.log(div(10, 5, 'div'));

// calc ============================================================

// let calc = (a, b, amal) => {
//     if (amal === 'add') {
//         return a + b;
//     } else if (amal === 'sub') {
//         return a - b;
//     } else if (amal === 'mul') {
//         return a * b;
//     } else if (amal === 'div') {
//         return a / b;
//     }
// }
// console.log(calc(10, 5, 'div'));



// function ahmadboy(){
//     console.log("Ishladi");
// }



// RANDOM ======================================================================================================



// MAIN STRUCTURES ===================================

// const PI = Math.PI;
// console.log(PI); // 3.141592653589793
    
// const E = Math.E;
// console.log(E); // 2.718281828459045

// const SQRT2 = Math.SQRT1_2;
// console.log(SQRT2); // SQUARE OF NUMBER AND OTHERS

// let round = Math.round(4.576467);
// console.log(round); // 5

// let ceil = Math.ceil(9.52793465);
// console.log(ceil); // 10

// let floor = Math.floor(3.59273845);
// console.log(floor); // 3

// let trunc = Math.trunc(4.457924572);
// console.log(trunc) // 4

// let son = Math.random();

// console.log(Math.floor(son * 10 + 1));

let secret = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

document.getElementById('guessBtn').onclick = function() {
  const guess = Number(document.getElementById('guessInput').value);
  attempts++;
  document.getElementById('attempts').textContent = attempts;

  let hint = '';
  if (guess === secret) {
    hint = 'Congratulation! You are right!';
  } else if (guess < secret) {
    hint = 'Less!';
  } else {
    hint = 'More!';
  }
  document.getElementById('hint').textContent = hint;

  // mini schedule
  const li = document.createElement('li');
  li.textContent = `Attempt ${attempts}: ${guess}`;
  document.getElementById('resultsList').appendChild(li);
};

// 'Retry' button
document.getElementById('restartBtn').onclick = function() {
  secret = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById('attempts').textContent = 0;
  document.getElementById('hint').textContent = '';
  document.getElementById('resultsList').innerHTML = '';
  document.getElementById('guessInput').value = '';
};

// 'Give up' button
document.getElementById('giveUpBtn').onclick = function() {
  alert(`Correct number was: ${secret}`);
  // Generate new number
  secret = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById('attempts').textContent = 0;
  document.getElementById('resultsList').innerHTML = '';
  document.getElementById('hint').textContent = 'TRY AGAIN!';
};

//   MINI LOTOREYA

document.getElementById('lotteryBtn').onclick = function() {
  const n1 = Math.floor(Math.random() * 10);
  const n2 = Math.floor(Math.random() * 10);
  const n3 = Math.floor(Math.random() * 10);
  let res = `${n1} ${n2} ${n3}`;
  if (n1 === n2 && n2 === n3) {
    res += ' Winner!';
  } else {
    res += ' Try again!';
  }
  document.getElementById('lotteryResult').textContent = res;
};


//   RANDOM BACKGROUND COLOR

document.getElementById('colorBtn').onclick = function() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
};

// NASTOL KUBIKI

document.getElementById('diceBtn').onclick = function() {
  const n = Math.floor(Math.random() * 6) + 1;
  document.getElementById('diceResult').textContent = `Chiqdi: ${n}`;
}; 
