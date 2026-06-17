const EventList = document.getElementById('eventList')
const Event1 = document.getElementById('event1')
const Event2 = document.getElementById('event2')
const Event3 = document.getElementById('event3')


// EventList.addEventListener('click', function(e){
//     console.log(' inside events clicked');
    
// })

// Event1.addEventListener('click',function(e){
//     console.log(e.target)
  
// })

// Event2.addEventListener('click',function(e){
//     console.log('event 2 is clicked')
//      e.stopPropagation()

// })

// Event3.addEventListener('click',function(e){
//     console.log(e.target, "event 3 target is here")
// })


// Event Delegation

document.querySelector('#eventList').addEventListener('click', function(e){
    if(e.target.tagName === 'LI'){
            let removeIt = e.target
            removeIt.remove()
    }
    console.log(e.target.tagName)
})