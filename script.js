/**
 * Truy suất component từ HTML
 */
const board = document.getElementById('game-board');


/**
 * Vẽ chương trình
 */
function draw() {
  board.innerHTML = '';
  drawSnake();
  drawFood();
}

/**
 * Vẽ con rắn
 */
function drawSnake() {
    console.log('Viết logic để vẽ con rắn ở đây');
};

/**
 * Vẽ thức ăn
 */
function drawFood() {
    console.log('Viết logic để vẽ thức ăn ở đây');
};

/**
 * ----- Test, debug ở đây -----
 */
draw();