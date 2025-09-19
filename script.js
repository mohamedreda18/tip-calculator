const calcBtn = document.getElementById('calc-btn')

const input = document.getElementById('input');

const tipAmount = document.getElementById('tip-amount')

const display = document.getElementById('display')

let total =0

calcBtn.addEventListener('click',()=>{

    total = (tipAmount.value/100)*input.value

    display.innerHTML= `Total ${total}$`

})
