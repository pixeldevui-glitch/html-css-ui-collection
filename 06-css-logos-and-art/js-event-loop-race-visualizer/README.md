# JavaScript Event Loop Race Visualizer (`setTimeout(0)` vs `Promise.then()`)

Visualizes why `console.log("A")`, `setTimeout(..., 0)` (`"B"`), and `Promise.resolve().then(...)` (`"C"`) print **`A -> C -> B`** instead of `A -> B -> C` — Microtask VIP Queue always preempts the Macrotask Queue!

Open `index.html` in any browser.
