# Async JavaScript — Complete Notes 

## 1. Core Problem: Synchronous Code

JavaScript **single-threaded** hai — ek waqt mein ek hi kaam karta hai.

**Restaurant Analogy (Synchronous Waiter):**
Waiter order leta hai, khud kitchen jaa kar khana banata hai, aur jab tak khana ready nahi hota wahin khada rehta hai. Is doraan **koi aur customer ka order nahi le sakta** — pura restaurant ruk jata hai.

```javascript
console.log("Order liya");
let khana = banaoKhanaSyncSlowly(); // 5 second lagte hain, sab ruk jata hai
console.log("Khana mil gaya:", khana);
console.log("Next customer ka order"); // 5 second baad chalega
```

**Problem:** Agar file read, API call, ya database query synchronous ho, to poori application **freeze** ho jati hai.

---

## 2. Async ka Solution: Smart Waiter

Asynchronous JavaScript mein waiter order leta hai, kitchen ko bhej deta hai, aur **wapis doosre customers ki taraf chala jata hai**. Jab khana ready hota hai, "ting!" ki ghanti baj jaati hai aur waiter khana serve kar deta hai.

> **Yaad rakhne ka one-liner:**
> "Yeh slow kaam shuru kar deta hoon, lekin wait nahi karta. Jab khatam ho, mujhe wapis bula lena (callback/then/await). Tab tak main doosre kaam karta rehta hoon."

---

## 3. Async JS ke 3 Tareeke (Evolution)

### A) Callbacks (Purana tareeka)

```javascript
banaoKhanaAsync(order, function(khana) {
  console.log("Khana mil gaya:", khana); // Yeh "ting" ghanti hai
});
console.log("Next customer ka order"); // Yeh pehle chalega
```

**Problem — "Callback Hell":** Agar kayi steps ho (banao → pack karo → deliver karo), to callbacks ke andar callbacks aate hain, jo padhna aur maintain karna mushkil hota hai.

### B) Promises (Behtar tareeka)

Promise ek **"token number"** ki tarah hai jo order dene ke baad milta hai. Teen states:

| State | Matlab |
|---|---|
| Pending | Khana ban raha hai |
| Fulfilled | Khana ready hai |
| Rejected | Kuch ghalat ho gaya (ingredient khatam) |

```javascript
banaoKhanaPromise(order)
  .then(khana => console.log("Khana mila:", khana))
  .catch(error => console.log("Masla ho gaya:", error));
```

### C) Async/Await (Modern aur saaf tareeka)

Yeh promises ko **synchronous code jaisa** likhne ka tareeka hai, lekin internally async hi hota hai.

```javascript
async function restaurantOrder() {
  try {
    console.log("Order de diya");
    let khana = await banaoKhanaPromise(order); // yahan ruko (sirf is function ke andar)
    console.log("Khana mila:", khana);
    let delivered = await deliverKhana(khana);
    console.log("Deliver ho gaya:", delivered);
  } catch (error) {
    console.log("Kuch masla hua:", error);
  }
}
```

> `await` = "thori der yahin ruko, lekin baahar sab chalta rahe."

---

## 4. Event Loop — Pura Mechanism (5 Steps)

1. **Call Stack (Main Waiter):** Synchronous code seedha yahan chalta hai, ek waqt mein ek kaam.
2. **Async kaam shuru:** `fetch`, `setTimeout`, `await` jaisi cheezein Web API / kitchen ko bhej di jaati hain. Main thread fauran free ho jata hai.
3. **Aage ka code continue:** Call stack khali ho gaya, to baaki synchronous code chal jata hai (isi liye "next customer" pehle print hota hai).
4. **Queue mein result aata hai:**
   - **Microtask queue** → Promises (`.then`, `await`) — **high priority**
   - **Callback/Macrotask queue** → `setTimeout`, etc. — **low priority**
5. **Event Loop (Ghanti check karne wala):** Continuously check karta hai — "call stack khali hai? queue mein kuch hai?" Agar haan, queue se task uthaa kar call stack par chala deta hai. Cycle hamesha chalta rehta hai. ↻

### Important Example (Exam-relevant trick question):

```javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
```

**Output: `1, 4, 3, 2`**

**Wajah:** Microtasks (Promises) ki priority macrotasks (`setTimeout`) se zyada hoti hai. Event loop pehle microtask queue ko completely empty karta hai, phir hi macrotask queue ki taraf jata hai.

---

## 5. Practical Use Cases

1. **API Calls / Fetch Data**
```javascript
async function getWeather(city) {
  const response = await fetch(`https://api.weather.com/${city}`);
  const data = await response.json();
  return data;
}
```

2. **File Reading/Writing (Node.js):** Server par file read karna without baaki requests ko block kiye.

3. **Database Queries**
```javascript
async function getUser(id) {
  const user = await db.users.findOne({ id });
  return user;
}
```

4. **Multiple Independent Requests Together — `Promise.all()`**
```javascript
const [user, orders, notifications] = await Promise.all([
  getUser(id),
  getOrders(id),
  getNotifications(id)
]);
```
Dashboard ke liye user data + orders + notifications ek saath fetch — total time kam ho jata hai.

5. **Timers/Animations:** `setTimeout` ya animations jo UI ko block kiye bina chalte hain.

6. **Image/Video Upload:** Upload chalta rahe, baaki page interactive rahe.


## 7. Quick Revision — Feynman Style Summary

- **Sync code:** Sab kuch line by line, agla kaam pichle ke khatam hone ka wait karta hai.
- **Async code:** Slow kaam ko "background" mein bhej do, baaki kaam chalao, jab result aaye to callback/then/await se handle karo.
- **Callbacks → Promises → Async/Await** = same concept, increasingly clean syntax.
- **Event Loop** = waiter jo continuously check karta rehta hai ke queue mein kuch aaya hai ya nahi.
- **Microtasks (Promises) > Macrotasks (setTimeout)** in priority.