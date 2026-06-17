# JavaScript Events - Mere Notes

## Mera Code (Reference)

```javascript
const EventList = document.getElementById('eventList')
const Event1 = document.getElementById('event1')
const Event2 = document.getElementById('event2')
const Event3 = document.getElementById('event3')

// Event Delegation
document.querySelector('#eventList').addEventListener('click', function(e){
    if(e.target.tagName === 'LI'){
            let removeIt = e.target
            removeIt.remove()
    }
    console.log(e.target.tagName)
})
```

---

## 1. Event Kya Hai?

Event ek signal hai jo browser generate karta hai jab koi action hota hai - jaise click, hover, keypress, page load, etc.

Mein ne apne code mein 4 elements select kiye - `EventList`, `Event1`, `Event2`, `Event3` - aur inn par click events lagaye.

## 2. Events Kyun Use Karte Hain?

- User ke interaction ko detect karne ke liye (click, type, scroll)
- Page ko dynamic banane ke liye - bina reload kiye content change karna
- Mein ne apne last code block mein yehi kiya - jab list item (`<li>`) par click hota hai, wo remove ho jata hai

## 3. Event Propagation

Jab kisi element par event fire hota hai, to wo event sirf usi element tak nahi rukta - DOM tree mein travel karta hai. Isi safar ko Propagation kehte hain.

### Propagation ke 3 Phases / Types:

**a) Capturing Phase (Top → Down)**
- Event `document` se shuru hokar target element tak jata hai
- Bohat kam use hota hai (addEventListener mein 3rd parameter `true` dena padta hai)

**b) Target Phase**
- Jis element par actually click hua, wahi "target" hai
- `e.target` yehi batata hai - kis element par click hua

**c) Bubbling Phase (Bottom → Up) - Default behavior**
- Event target se shuru hokar upar parent elements tak "bubble" karta hai

### Mein ne Apne Code Mein Bubbling Kahan Use Ki - Event Delegation

```javascript
document.querySelector('#eventList').addEventListener('click', function(e){
    if(e.target.tagName === 'LI'){
            let removeIt = e.target
            removeIt.remove()
    }
})
```

Ye Event Delegation ka practical example hai. Mein ne har `<li>` par alag listener lagane ke bajaye sirf parent `#eventList` par ek listener lagaya. Jab koi bhi `<li>` click hoti hai, event bubble hokar `#eventList` tak pohanchta hai. Phir mein ne `e.target` se check kiya ke actual click kis element (LI) par hua, aur us specific LI ko `.remove()` se delete kar diya.

**Fayda:** Agar future mein naye `<li>` items add hon, to bhi mera listener kaam karega - kyun ke parent par event hai, child par nahi.

## 4. Event Object (`e`)

Jab bhi event fire hota hai, JavaScript automatically ek Event Object create karta hai - mere code mein ye `e` parameter hai. Is object mein useful information hoti hai:

| Property/Method | Kya karta hai |
|---|---|
| `e.target` | Jis element par actual click hua |
| `e.currentTarget` | Jis element par listener attach hai |
| `e.type` | Event ka naam (e.g., "click") |
| `e.stopPropagation()` | Bubbling/Capturing ko rok deta hai |
| `e.preventDefault()` | Element ka default behavior cancel karta hai |

## 5. `e.target` vs `e.currentTarget` - Important Difference

Mere Event Delegation code mein ye difference bohat important hai:

```javascript
document.querySelector('#eventList').addEventListener('click', function(e){
    console.log(e.target)        // Jis <li> par click hua
    console.log(e.currentTarget) // Hamesha #eventList (jahan listener laga hai)
})
```

- `e.target` = kahan click hua (dynamic, badal sakta hai)
- `e.currentTarget` = kahan listener attached hai (fix rehta hai)

Yehi wajah hai ke mein ne `if(e.target.tagName === 'LI')` check lagaya - warna `#eventList` (UL) par click hone par bhi code chal jata, jo galat hota.

## 6. `stopPropagation()` Kya Hai?

Apne commented code mein mein ne ye likha tha:

```javascript
Event2.addEventListener('click',function(e){
    console.log('event 2 is clicked')
     e.stopPropagation()
})
```

`e.stopPropagation()` ka kaam: Jab `Event2` par click hota hai, normally ye event bubble hokar parent elements (jaise `EventList`) tak jata - aur unke listeners bhi fire hote. Lekin `stopPropagation()` is safar ko wahin rok deti hai.

**Matlab:** `Event2` ka apna listener chalega, lekin parent (`EventList`) ka listener nahi chalega.

**Analogy:** Jaise mein ne ek aawaz di jo normally room se bahar (parent tak) sunai deti - lekin `stopPropagation()` ek soundproof wall laga deta hai jo aawaz ko bahar jane se rok deti hai.

## 7. `preventDefault()` Kya Hai?

Ye kuch elements ke default/built-in behavior ko cancel karta hai. Examples:

- `<a>` tag par click → normally naye page par le jata hai → `preventDefault()` se navigation rok jati hai
- `<form>` submit → normally page reload hota hai → `preventDefault()` se reload nahi hoga
- Checkbox click → normally check/uncheck hota hai → `preventDefault()` se ye action block ho jata hai

```javascript
link.addEventListener('click', function(e){
    e.preventDefault()  // page navigate nahi karega
    console.log('Link clicked, but no navigation')
})
```

## 8. stopPropagation vs preventDefault - Quick Difference

| | `stopPropagation()` | `preventDefault()` |
|---|---|---|
| Kaam | Event ko aur elements tak jane se rokta hai | Element ka default action cancel karta hai |
| Affect | Event flow (bubbling/capturing) | Element ka built-in behavior |
| Example | Parent listener fire nahi hoga | Link navigate nahi karega, form submit nahi hoga |

---

## Extra Concepts Jo Mein Ne Add Kiye (Related)

### 9. `addEventListener()` Syntax

```javascript
element.addEventListener('eventType', callbackFunction, useCapture)
```

- **eventType**: "click", "mouseover", "keydown", "submit", etc.
- **callbackFunction**: Jo function event hone par chalega
- **useCapture** (optional, default `false`): `true` set karoon to Capturing phase mein listener chalega, warna Bubbling phase mein

### 10. `removeEventListener()`

Mere code mein nahi tha, lekin related concept hai - kabhi kabhi listener ko hatana padta hai:

```javascript
function handleClick(e) { console.log('clicked') }

element.addEventListener('click', handleClick)
element.removeEventListener('click', handleClick)  // hata diya
```

**Note:** Anonymous functions (jaise mere code mein hain) ko `removeEventListener` se hata nahi sakte - isliye named functions use karna better practice hai jab removal ki zarurat ho.

### 11. Multiple Elements - forEach Loop Alternative

Mere commented code mein `Event1`, `Event2`, `Event3` teen alag elements hain jin par alag-alag listeners lagaye gaye. Ek alternative tareeqa forEach loop se hota hai:

```javascript
document.querySelectorAll('.event-item').forEach(item => {
    item.addEventListener('click', function(e){
        console.log(e.target)
    })
})
```

Lekin Event Delegation (jo mein ne use kiya) zyada efficient hai - especially dynamic content ke liye.

### 12. Common Event Types (Sirf Click Nahi)

| Event Type | Kab Fire Hota Hai |
|---|---|
| `click` | Element par click |
| `dblclick` | Double click |
| `mouseover` / `mouseout` | Mouse hover karne par |
| `keydown` / `keyup` | Keyboard key press |
| `submit` | Form submit hone par |
| `change` | Input value change hone par |
| `load` | Page/image load hone par |
| `DOMContentLoaded` | HTML fully load hone par |

### 13. `this` keyword vs `e.target`

Regular function (arrow function nahi) mein:

```javascript
Event1.addEventListener('click', function(e){
    console.log(this)      // Event1 (jahan listener laga)
    console.log(e.target)  // jo actually click hua
})
```

`this` aksar `e.currentTarget` ke barabar hota hai (regular functions mein).

---

## Conclusion

Mera original code Event Delegation + Bubbling ka solid practical example tha. Upar wale extra points isi concept ko complete karte hain - especially `e.target` vs `e.currentTarget`, aur `removeEventListener` jo Advanced JS Fellowship task (prototype chain, ES6+) mein zaroor relevant honge.