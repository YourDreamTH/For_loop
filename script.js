const result = document.getElementById('result')
const inputs1 = document.getElementById('input1')
const inputs2 = document.getElementById('input2')
const btn = document.getElementById('btn')

btn.addEventListener('click',function(){
    const input1 = inputs1.value
    const input2 = inputs2.value
    if (inputs1.value === '' || inputs2.value === '') {
    result.textContent = 'Enter Number';
  } 
  else {
    let output = '';
    for (let i = input1; i <= input2; i++) {
      output += i + ' ';
    }
    result.textContent = output;
  }
});