console.log('Console 1: hello')
const no1 = {
    domSelect:document.querySelector('#no1'),
    id:'1',
}
const no2 = {
    domSelect:document.querySelector('#no2'),
    id:'2',
}
const no3 = {
    domSelect:document.querySelector('#no3'),
    id:'3',
}
const no4 = {
    domSelect:document.querySelector('#no4'),
    id:'4',
}
const no5 = {
    domSelect:document.querySelector('#no5'),
    id:'5',
}
const no6 = {
    domSelect:document.querySelector('#no6'),
    id:'6',
}
const no7 = {
    domSelect:document.querySelector('#no7'),
    id:'7',
}
const no8 = {
    domSelect:document.querySelector('#no8'),
    id:'8',
}
const no9 = {
    domSelect:document.querySelector('#no9'),
    id:'9',
}
const no0 = {
    domSelect:document.querySelector('#no0'),
    id:'0',
}

const plus = document.querySelector('#plus')
const egal = document.querySelector('#equal')
const minus = document.querySelector('#minus')
const decimal = document.querySelector('#decimal')
const steluta = document.querySelector('#steluta')
const clearBtn = document.querySelector('#clear-btn')
const impartire = document.querySelector('#impartire')
const text=document.querySelector('#text-area')
const bkspc=document.querySelector('#backspace')


const calculator= {
number:'',
number2:'',
unary:'',
memory:0,
}



no1.domSelect.addEventListener('click',  ()=>{
    if(calculator.unary==='') {
        calculator.number+=no1.id
        text.textContent+=no1.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no1.id
        text.textContent+=no1.id

    }
})
no2.domSelect.addEventListener('click', ()=>{
    if(calculator.unary==='') {
        calculator.number+=no2.id
        text.textContent+=no2.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no2.id;
        text.textContent+=no2.id
    }
})

no3.domSelect.addEventListener('click', ()=>{
    if(calculator.unary==='') {
        calculator.number+=no3.id
        text.textContent+=no3.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no3.id;
        text.textContent+=no3.id
    }
})

no4.domSelect.addEventListener('click', ()=>{
    if(calculator.unary==='') {
        calculator.number+=no4.id
        text.textContent+=no4.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no4.id;
        text.textContent+=no4.id
    }
})

no5.domSelect.addEventListener('click', ()=>{
    if(calculator.unary==='') {
        calculator.number+=no5.id
        text.textContent+=no5.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no5.id;
        text.textContent+=no5.id
    }
})

no6.domSelect.addEventListener('click', ()=>{
    if(calculator.unary==='') {
        calculator.number+=no6.id
        text.textContent+=no6.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no6.id;
        text.textContent+=no6.id
    }
})

no7.domSelect.addEventListener('click', ()=>{
    if(calculator.unary==='') {
        calculator.number+=no7.id
        text.textContent+=no7.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no7.id;
        text.textContent+=no7.id
    }
})

no8.domSelect.addEventListener('click', ()=>{
    if(calculator.unary==='') {
        calculator.number+=no8.id
        text.textContent+=no8.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no8.id;
        text.textContent+=no8.id
    }
})

no9.domSelect.addEventListener('click', ()=>{
    if(calculator.unary==='') {
        calculator.number+=no9.id
        text.textContent+=no9.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no9.id;
        text.textContent+=no9.id
    }
})

no0.domSelect.addEventListener('click', ()=>{
    if(calculator.unary==='') {
        calculator.number+=no0.id
        text.textContent+=no0.id
    }else{
        text.textContent=`${calculator.number2}`
        calculator.number2+=no0.id;
        text.textContent+=no0.id
    }
})


bkspc.addEventListener('click', ()=>{
    if(!calculator.unary) {
        calculator.number=calculator.number.substring(0, calculator.number.length - 1);
        text.textContent=text.textContent.substring(0, text.textContent.length - 1);
    } else {
        calculator.number2=calculator.number2.substring(0, calculator.number2.length - 1);
        text.textContent=text.textContent.substring(0, text.textContent.length - 1);
    } 
                                    
;})




clearBtn.addEventListener('click', function(){text.textContent=""; calculator.number=''; calculator.number2='';calculator.unary='';calculator.memory=0})
plus.addEventListener('click', ()=> {if(calculator.number==='') {}
                                     else if(calculator.number2===''){calculator.unary='+';text.textContent='+';}
                                     else{operator();calculator.unary='+'}})
minus.addEventListener('click', ()=> {if(calculator.number==='') {}
                                      else if(calculator.number2===''){calculator.unary='-';text.textContent='-'}else{operator();calculator.unary='-'}})
steluta.addEventListener('click', ()=> {if(calculator.number==='') {}
                                        else if(calculator.number2===''){calculator.unary='*';text.textContent='*'}else{operator();calculator.unary='*'}})
impartire.addEventListener('click', ()=> {if(calculator.number==='') {}
                                         else if(calculator.number2===''){calculator.unary='/';text.textContent='/'}else{operator();calculator.unary='/'}})
decimal.addEventListener('click', ()=>{
    if(text.textContent.includes('.')) {}
    else if(calculator.unary==='') {calculator.number+='.';text.textContent+='.'}
    else if(text.textContent.includes('.')) {}
    else if(calculator.memory) {calculator.memory+='.';text.textContent+='.'}
    else {calculator.number2+='.';text.textContent+='.';}})
egal.addEventListener('click', operator)





function add() {
    calculator.number=parseFloat(calculator.number)
    calculator.number2=parseFloat(calculator.number2)
    calculator.memory = calculator.number + calculator.number2
    if(calculator.memory%1===0) {return text.textContent=calculator.memory}
    else {return text.textContent=calculator.memory.toFixed(3)}
    

}
function subtract() {
    calculator.number=parseFloat(calculator.number)
    calculator.number2=parseFloat(calculator.number2)
    calculator.memory = calculator.number - calculator.number2
    if(calculator.memory%1===0) {return text.textContent=calculator.memory}
    else {return text.textContent=calculator.memory.toFixed(3)}}
function multiply() {
    calculator.number=parseFloat(calculator.number)
    calculator.number2=parseFloat(calculator.number2)
    calculator.memory= calculator.number * calculator.number2
    if(calculator.memory%1===0) {return text.textContent=calculator.memory}
    else {return text.textContent=calculator.memory.toFixed(3)}}

function division() {
    calculator.number=parseFloat(calculator.number)
    calculator.number2=parseFloat(calculator.number2)
    calculator.memory = calculator.number / calculator.number2
    if(calculator.number2===0) {text.textContent=`"insert snarky remark"`}
    else {return text.textContent = calculator.memory}
}


function operator() {
   
    if(calculator.unary==='+' && calculator.number2) { add();calculator.unary='+';calculator.number=calculator.memory;calculator.number2=''}
    else if(calculator.unary==='-' && calculator.number2) {subtract();calculator.unary='-';calculator.number=calculator.memory;calculator.number2=''}
    else if(calculator.unary==='*' && calculator.number2) { multiply();calculator.unary='*';calculator.number=calculator.memory;calculator.number2=''}
    else if(calculator.unary==='/' && calculator.number2) { division();calculator.unary='/';calculator.number=calculator.memory;calculator.number2=''}
}


/*
Applied finishing touches to calculator project 
there are still some bugs, but not necessary to the project specifications
last thing to implement is keyboard support, which means i need to duplicate the 
buttons event listeners (18 buttons in total, mind you!!!)or make a function for each button and write both event listeners 
which i chose not to do because its time consuming.
Last thoughts, went more smoothly than i anticipated, lots of instances to keep in mind, happy how it all 
came out.
For future me, has russia invaded europe ? 
did you move town ?
was js worth learning ?
*/