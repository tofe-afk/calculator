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
        text.textContent`${calculator.number2}`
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


clearBtn.addEventListener('click', function(){text.textContent=""; calculator.number=''; calculator.number2='';calculator.unary='';calculator.memory=0})
plus.addEventListener('click', ()=> {if(calculator.number2===''){calculator.unary='+';text.textContent='+';}
                                        else{operator()}})
minus.addEventListener('click', ()=> {calculator.unary='-';text.textContent='-'})
steluta.addEventListener('click', ()=> {calculator.unary='*';text.textContent='*'})
impartire.addEventListener('click', ()=> {calculator.unary='/';text.textContent='/'})
egal.addEventListener('click', operator)




function add() {
    calculator.number=parseInt(calculator.number)
    calculator.number2=parseInt(calculator.number2)
    calculator.memory= calculator.number + calculator.number2
    return text.textContent=calculator.memory

}
function subtract() {
    calculator.number=parseInt(calculator.number)
    calculator.number2=parseInt(calculator.number2)
    calculator.memory = calculator.number - calculator.number2
    return text.textContent = calculator.memory
}
function multiply() {
    calculator.number=parseInt(calculator.number)
    calculator.number2=parseInt(calculator.number2)
    calculator.memory= calculator.number * calculator.number2
    return text.textContent = calculator.memory
}
function division() {
    calculator.number=parseInt(calculator.number)
    calculator.number2=parseInt(calculator.number2)
    calculator.memory = calculator.number / calculator.number2
    if(calculator.number2===0) {text.textContent=`"insert snarky remark"`}
    else{ text.textContent = calculator.memory}
}


function operator() {
   
    if(calculator.unary==='+') { add();calculator.unary='+';calculator.number=calculator.memory;calculator.number2=''}
    else if(calculator.unary==='-') {subtract();calculator.unary='-';calculator.number=calculator.memory;calculator.number2=''}
    else if(calculator.unary==='*') { multiply();calculator.unary='*';calculator.number=calculator.memory;calculator.number2=''}
    else if(calculator.unary==='/') { division();calculator.unary='/';calculator.number=calculator.memory;calculator.number2=''}
}


/*
where i left off

1.made modifications to operator btns to operate when pressed 
*/