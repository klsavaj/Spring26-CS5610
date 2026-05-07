---
style: ./styles.css
---

# Breakout Game

This project migrates the classic MDN Breakout game to the Observable Framework.

```js
import {BreakoutGame} from "./game.js";
```

<div class="breakout-container">
  <canvas id="myCanvas" width="480" height="320"></canvas>
  <button id="runButton" class="start-btn">Start Game</button>
</div>

```js
// Initialize the game instance
const game = new BreakoutGame("myCanvas");
const button = document.getElementById("runButton");

// Attach event listener to the start button
button.onclick = () => {
    game.startGame();
};

// Ensure cleanup when the cell is re-evaluated
invalidation.then(() => {
    game.destroy();
    button.onclick = null;
});
```
