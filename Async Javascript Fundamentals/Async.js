// Annoted Exercise
const startBtn = document.getElementById('start')
const stopBtn = document.getElementById('stop')
let stopUpdateTxt;
const startChangingText = function(){
   const updateTxt = function(){
    document.querySelector('h1').innerHTML = "Method is working"
   } 
  stopUpdateTxt =  setTimeout(updateTxt, 2000)
  console.log('started');
  
}

const stopChangingText = function(){
    clearTimeout(stopUpdateTxt)
    console.log('stopped');
    stopUpdateTxt = null
    
}

startBtn.addEventListener('click', startChangingText)
stopBtn.addEventListener('click', stopChangingText)