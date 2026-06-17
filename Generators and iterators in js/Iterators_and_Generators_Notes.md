# JavaScript Iterators & Generators

> Dev Weekends Fellowship — JS Advanced Notes
> Topic: Iterators & Generators (ES6+)

---

## 1. Iterator Kya Hota Hai?

Iterator ek **object** hota hai jo `next()` method implement karta hai, aur har call par ek specific shape ka object return karta hai:

```javascript
{ value: <kuch_bhi>, done: <true/false> }
```

Koi bhi object **"iterable"** tab kehlata hai jab woh **`Symbol.iterator`** protocol follow kare. Yehi mechanism hai jo `for...of`, spread operator (`...`), aur destructuring ko built-in tareeqay se kaam karne deta hai.

### Manual Iterator Banana

```javascript
function createIterator(array) {
  let index = 0;
  return {
    next: function() {
      if (index < array.length) {
        return { value: array[index++], done: false };
      } else {
        return { value: undefined, done: true };
      }
    }
  };
}

const iterator = createIterator(['a', 'b', 'c']);
console.log(iterator.next()); // { value: 'a', done: false }
console.log(iterator.next()); // { value: 'b', done: false }
console.log(iterator.next()); // { value: 'c', done: false }
console.log(iterator.next()); // { value: undefined, done: true }
```

### Custom Iterable Object (`Symbol.iterator`)

```javascript
const myCollection = {
  items: [10, 20, 30],
  [Symbol.iterator]() {
    let index = 0;
    const items = this.items;
    return {
      next() {
        return index < items.length
          ? { value: items[index++], done: false }
          : { value: undefined, done: true };
      }
    };
  }
};

for (const val of myCollection) {
  console.log(val); // 10, 20, 30
}
```

### Iterators Kyun Use Karte Hain?

| Reason | Explanation |
|---|---|
| Standardized traversal | Arrays, Maps, Sets, Strings — sab same `for...of` syntax se traverse hote hain |
| Lazy evaluation | Values on-demand generate hoti hain, pre-computed nahi — memory efficient |
| Custom data structures | Apni classes (linked list, tree, etc.) ko native loops ke saath compatible banaya ja sakta hai |
| Infinite sequences | Infinite sequence define kar sakte hain bina memory crash ke |

---

## 2. Generator Kya Hota Hai?

Generator ek **special function** hai jo `function*` syntax se define hota hai, aur **`yield`** keyword se execution ko **pause aur resume** karta hai.

> Generator function call karne par code immediately execute **nahi** hota — ek **generator object** return hota hai, jo khud-ba-khud iterator protocol implement karta hai.

### Basic Example

```javascript
function* numberGenerator() {
  console.log('Start');
  yield 1;
  console.log('Resumed after first yield');
  yield 2;
  console.log('Resumed after second yield');
  yield 3;
  return 'Done';
}

const gen = numberGenerator();
console.log(gen.next()); // logs 'Start', returns { value: 1, done: false }
console.log(gen.next()); // logs 'Resumed...', returns { value: 2, done: false }
console.log(gen.next()); // returns { value: 3, done: false }
console.log(gen.next()); // returns { value: 'Done', done: true }
```

### Generators with `for...of`

```javascript
function* range(start, end) {
  for (let i = start; i <= end; i++) {
    yield i;
  }
}

for (const num of range(1, 5)) {
  console.log(num); // 1, 2, 3, 4, 5
}
```

### Infinite Sequence (Lazy Evaluation)

```javascript
function* infiniteCounter() {
  let i = 0;
  while (true) {
    yield i++;
  }
}

const counter = infiniteCounter();
console.log(counter.next().value); // 0
console.log(counter.next().value); // 1
console.log(counter.next().value); // 2
// Crash nahi hoga — sab values memory mein store nahi ho rahi
```

### Generators Kyun Use Karte Hain?

| Use Case | Kyun Important Hai |
|---|---|
| Custom iterators banana | `Symbol.iterator` manually likhne ki zaroorat nahi |
| Lazy data processing | Bade datasets/streams ko chunk-by-chunk process karna |
| Infinite sequences | IDs generate karna, polling, counters jo kabhi khatam nahi hote |
| Async flow control (historical) | `async/await` se pehle generators + Promises mil kar async code synchronous tarah likhte the |
| Pausable state machines | Step-by-step wizards, undo/redo systems, game loops |

> **Important Connection:** `async/await` ke peeche conceptually generators ka hi idea hai — `await` function ko pause karta hai jab tak Promise resolve na ho, exactly jaise `yield` generator ko pause karta hai.

---

## 3. Iterator vs Generator — Quick Comparison

| Aspect | Iterator | Generator |
|---|---|---|
| Definition | Object jo `next()` implement kare | Special function (`function*`) jo iterator return kare |
| Implementation effort | Manual — har step likhna padta hai | Automatic — `yield` khud state manage karta hai |
| Pause/resume | Manually code karna padta hai | Built-in (`yield` se) |
| Use case | Custom traversal logic jab full control chahiye | Quick, readable iterator creation |

---

## 4. Quick Self-Check Questions

1. `next()` method kya return karta hai, aur uske do properties kya hote hain?
2. `Symbol.iterator` protocol kis liye use hota hai?
3. Generator function call karne par turant code execute kyun nahi hota?
4. Infinite generator memory crash kyun nahi karta?
5. Generators aur `async/await` ka conceptual connection kya hai?
6. Manual iterator banane aur generator se iterator banane mein effort ka farq kya hai?

---

*Prepared for Dev Weekends Fellowship — JS Advanced Task reference notes.*
