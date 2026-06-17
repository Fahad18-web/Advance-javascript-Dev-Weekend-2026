# JavaScript Notes: Constructor Functions & `Function.prototype.call()`

**Topic:** Constructor function reuse using `.call()` — directly related to your Prototype Chain study for JS Advanced Task 01.

---

## 1. Original Code

```javascript
function SetUsername (username) {
this.username = username
console. log("called");
}

function createUser (username, email, password) {
SetUsername.call(this, username)
this.emailemail = email
this.password = password
chai = new createUser("Fahad", "artificialai394@gmail.com", "1234")
console. log(chai);
}
```

---

## 2. Concept Being Demonstrated

`SetUsername.call(this, username)` is **function borrowing**. Instead of writing the username-setting logic again inside `createUser`, you are "borrowing" the `SetUsername` function and forcing its `this` to point to the new object being created by `createUser`. This is a classic technique used before ES6 `class` + `super()` existed, and it directly ties into prototype chain mechanics — `.call()`, `.apply()`, and `.bind()` are all `this`-binding methods on `Function.prototype`.

---

## 3. Bugs Identified

| # | Issue | Line | Explanation | Severity |
|---|-------|------|--------------|----------|
| 1 | `this.emailemail = email` | Inside `createUser` | Typo — property name duplicated ("emailemail" instead of "email"). Object will store an unintended key. | Minor |
| 2 | `chai = new createUser(...)` is written **inside** `createUser` itself | Inside `createUser` | This means every single call to `createUser` triggers *another* `new createUser(...)` call inside it, which triggers another, and so on — infinite recursion → **`RangeError: Maximum call stack size exceeded`** (stack overflow) the moment you actually invoke `createUser` anywhere. | Critical |
| 3 | `chai` is not declared with `let`/`const`/`var` | Inside `createUser` | Creates an implicit global variable in non-strict mode, or throws `ReferenceError` if the file is an ES Module / strict mode (relevant since you're studying ES Modules vs CommonJS). | Moderate |
| 4 | `console. log(...)` | Both functions | Space between `console` and `.log` — JavaScript ignores whitespace around the dot operator, so this *runs fine*, but it's non-standard formatting and will get flagged by any linter (ESLint/Prettier). | Cosmetic |

The critical bug (#2) is the one that actually breaks execution. The test/instantiation line (`chai = new createUser(...)`) must live **outside** the function definition — it should never call itself from within its own body.

---

## 4. Corrected Code

```javascript
function SetUsername(username) {
  this.username = username;
  console.log("called");
}

function createUser(username, email, password) {
  SetUsername.call(this, username); // borrowing SetUsername's logic, binding `this` to the new createUser instance
  this.email = email;
  this.password = password;
}

// Instantiation happens OUTSIDE createUser, not inside it
const chai = new createUser("Fahad", "artificialai394@gmail.com", "1234");
console.log(chai);
```

**Expected Output:**
```
called
createUser { username: 'Fahad', email: 'artificialai394@gmail.com', password: '1234' }
```

---

## 5. Key Takeaway for Prototype Chain Revision

- `.call(thisArg, ...args)` immediately invokes a function with a custom `this` — this is the foundation for understanding how constructor functions can share logic without using `class`.
- When `new createUser(...)` runs, `this` inside `createUser` is a brand-new empty object linked to `createUser.prototype`. Passing that same `this` into `SetUsername.call(this, username)` lets `SetUsername` write directly onto that same new object instead of creating a separate one.
- Never instantiate a function from within its own definition — that's a self-referencing call, not a recursive base case, so there's no exit condition.

---

*Note: agar aap chahein to is concept ka next step — `.apply()` vs `.call()` vs `.bind()` ka comparison table — bhi bana ke de sakta hoon.*