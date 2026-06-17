const startBtnId = document.getElementById('start')
const stopBtnId = document.getElementById('stop')

// generate random Color
const randomColors = function () {
    const hex = '0123456789ABCDEF'
     let color = '#'

    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)]
    }

    console.log(color);
    return color

}

// Event loop 
let curtentInterval;
const startChangingColor = function () {
   
    let colorChanging = function () {
        document.body.style.backgroundColor = randomColors();
    }
    if (!curtentInterval) {
        curtentInterval = setInterval(colorChanging, 1000)
    }
   console.log('Started');
   
}

const stopChangingColor = function () {
    clearInterval(curtentInterval)
    curtentInterval = null      /* this is good for production grade  */
    console.log('Stopped');
    
}


startBtnId.addEventListener('click', startChangingColor)
stopBtnId.addEventListener('click', stopChangingColor)