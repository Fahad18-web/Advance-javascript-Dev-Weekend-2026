# JavaScript Module Systems: CommonJS vs ES Modules (ESM)

> Dev Weekends Fellowship — JS Advanced Notes
> Topic: Module Systems

---

## 1. Module Kya Hota Hai?

Module ek **independent file** hoti hai jo apna khud ka scope rakhti hai — uske variables, functions, aur classes by default doosri files ke liye accessible nahi hote, jab tak unhe explicitly **export** na kiya jaye. Modules ka maqsad hai:

- Global namespace pollution se bachna
- Code ko reusable, organized chunks mein todna
- Large applications ko maintainable rakhna

JavaScript mein modules ke do major systems hain: **CommonJS (CJS)** aur **ES Modules (ESM)**.

---

## 2. CommonJS (CJS)

### Background
- 2009 mein Kevin Dangoor ne introduce kiya — server-side JS (Node.js) ke liye design hua.
- Node.js ka **default** module system rahta hai (jab tak `package.json` mein `"type": "module"` set na ho).

### Syntax

```javascript
// math.js — Exporting
function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}

module.exports = { add, subtract };
```

```javascript
// app.js — Importing
const { add, subtract } = require('./math.js');

console.log(add(5, 3));      // 8
console.log(subtract(10, 4)); // 6
```

### Key Characteristics

| Property | Detail |
|---|---|
| Loading | **Synchronous** — file load hote hi turant execute hota hai |
| Keyword | `require()` / `module.exports` |
| File extension | `.js` (default in Node) ya `.cjs` |
| Top-level `this` | `module.exports` object ko refer karta hai |
| Conditional imports | Allowed (kahin bhi `require()` call kar sakte hain) |
| Browser support | Native nahi — bundler (Webpack/Browserify) chahiye |

### Conditional Require Example

```javascript
if (condition) {
  const module = require('./someModule'); // valid in CommonJS
}
```

---

## 3. ES Modules (ESM)

### Background
- ECMAScript 2015 (ES6) ke saath official JavaScript standard ke tor par introduce hua.
- Browser aur Node.js dono mein modern, standardized approach hai.

### Syntax

```javascript
// math.mjs — Exporting
export function add(a, b) {
  return a + b;
}
export function subtract(a, b) {
  return a - b;
}
export default function multiply(a, b) {
  return a * b;
}
```

```javascript
// app.mjs — Importing
import multiply, { add, subtract } from './math.mjs';

console.log(add(5, 3));      // 8
console.log(multiply(4, 2)); // 8
```

### Key Characteristics

| Property | Detail |
|---|---|
| Loading | **Asynchronous** — compile-time par static analysis hoti hai |
| Keyword | `import` / `export` |
| File extension | `.mjs`, ya `.js` with `"type": "module"` in `package.json` |
| Top-level `this` | `undefined` |
| Conditional imports | Top-level static, sirf `import()` (dynamic) conditional ho sakta hai |
| Browser support | Native — `<script type="module">` |
| Tree-shaking | Possible (bundlers dead code remove kar sakte hain) |

### Dynamic Import (Conditional ESM)

```javascript
if (condition) {
  const module = await import('./someModule.mjs'); // returns a Promise
}
```

> Static `import` statement hamesha file ke **top level** par hona chahiye — beech mein `if` block ke andar likhna **SyntaxError** dega.

---

## 4. Side-by-Side Comparison

| Feature | CommonJS (CJS) | ES Modules (ESM) |
|---|---|---|
| Syntax | `require()` / `module.exports` | `import` / `export` |
| Loading type | Synchronous (runtime) | Asynchronous (static, compile-time) |
| File extension | `.js` / `.cjs` | `.mjs` / `.js` (with `"type": "module"`) |
| Tree-shaking | Nahi (dynamic nature ki wajah se) | Haan |
| Top-level `this` | `module.exports` | `undefined` |
| Browser native support | Nahi | Haan |
| Circular dependency handling | Partial exports return karta hai | Live bindings ke saath better |
| Import location | Kahin bhi (conditional allowed) | Top-level only (dynamic import alag hai) |

---

## 5. Conceptual Core Difference

**CommonJS** modules **runtime** par load hote hain — `require()` call hote hi us file ka code synchronously execute hota hai aur ek object return hota hai. Isi wajah se conditional/dynamic `require()` possible hai.

**ES Modules** ka structure **static** hota hai — JS engine compile-time par hi pura dependency graph build kar leta hai, isliye:
- Tree-shaking possible hai (sirf used code bundle mein jata hai)
- Imports/exports top-level par fixed positions par hone chahiye
- Live bindings milte hain (exported value change ho to importer mein bhi reflect hota hai)

---

## 6. Kab Kaunsa System Use Karein?

| Scenario | Recommendation |
|---|---|
| Naya Node.js project | **ESM** (`"type": "module"` package.json mein add karein) |
| Purani Node.js library maintain karna | **CommonJS** compatibility ke liye |
| Frontend framework (React, Vue, Vite, Webpack) | **ESM** (bundlers ye expect karte hain) |
| Interview / Fellowship assessment | Dono ka conceptual difference clearly explain karna important hai |

---

## 7. Quick Self-Check Questions

1. CommonJS mein `require()` synchronous kyun hai, aur isse koi problem browser mein kyun ho sakti hai?
2. ESM mein static imports top-level par hi kyun rakhne padte hain?
3. Tree-shaking ESM mein possible hai, CommonJS mein nahi — wajah kya hai?
4. `module.exports` aur `export default` mein functional difference kya hai?
5. Dynamic `import()` aur static `import` mein kya farq hai — dono ka return type kya hota hai?

---

*Prepared for Dev Weekends Fellowship — JS Advanced Task reference notes.*
