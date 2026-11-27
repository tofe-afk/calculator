console.log('Console 1: hello')
const no1 = document.querySelector('#no1')
const no2 = document.querySelector('#no2')
const no3 = document.querySelector('#no3')
const no4 = document.querySelector('#no4')
const no5 = document.querySelector('#no5')
const no6 = document.querySelector('#no6')
const no7 = document.querySelector('#no7')
const no8 = document.querySelector('#no8')
const no9 = document.querySelector('#no9')
const no0 = document.querySelector('#no0')
const plus = document.querySelector('#plus')
const egal = document.querySelector('#equal')
const minus = document.querySelector('#minus')
const decima = document.querySelector('#decimal')
const steluta = document.querySelector('#steluta')
const clearBtn = document.querySelector('#clear-btn')
const impartire = document.querySelector('#impartire')
const text=document.querySelector('#text-area')


no1.addEventListener('click', render(1))

function render(a) {
    text.textContent = a
}


function add(a,b) {
    return console.log(a + b)
}

function subtract(a,b) {
    return console.log(a - b)
} 

function multiply(a,b) {
    return console.log(a * b)
}

function division(a,b) {
    return console.log(a / b)
}

let number=10
let number2=2
let unary

function operator(a,b,c) {
    if(a==='+') {add(b, c)}
    else if(a==='-') {subtract(b,c)}
    else if(a==='*') {multiply(b,c)}
    else if(a==='/') {division(b,c)}
}

