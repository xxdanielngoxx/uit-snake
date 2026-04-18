/**
 * Truy suất component từ HTML
 */
const board = document.getElementById('game-board');

/**
 * Truy suất các phần tử khác từ HTML để sử dụng trong game, bao gồm:
 * - instructionText: phần tử chứa hướng dẫn chơi game
 * - logo: phần tử chứa logo của game
 */
const instructionText = document.getElementById('instruction-text');
const logo = document.getElementById('logo');

/**
 * Định nghĩa biến cho kích thước của grid
 */
const gridSize = 20;

/**
 * Định nghĩa biến cho rắn
 * Ở đây chúng ta sẽ lưu trữ vị trí của rắn dưới dạng một mảng các đối tượng, 
 * mỗi đối tượng có thuộc tính x và y đại diện cho vị trí của một đoạn của rắn trên lưới. 
 * Ban đầu, rắn sẽ bắt đầu ở vị trí (10, 10) trên lưới.
 */
let snake = [{ x: 10, y: 10 }];

/**
 * Định nghĩa biến cho thức ăn
 */
let food = generateFood();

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
    snake.forEach((segment) => {
    /**
     * Tạo snake element
     */    
    const snakeElement = document.createElement('div');
    snakeElement.className = 'snake';

    /**
     * Đặt vị trí của snake element dựa trên tọa độ x và y
     */
    snakeElement.style.gridColumn = segment.x;
    snakeElement.style.gridRow = segment.y;

    /**
     * Thêm snake element vào board
     */
    board.appendChild(snakeElement);
  });
};

/**
 * Tạo thức ăn ngẫu nhiên
 */
function generateFood() {
  const x = Math.floor(Math.random() * gridSize) + 1;
  const y = Math.floor(Math.random() * gridSize) + 1;
  return { x, y };
}

/**
 * Vẽ thức ăn
 */
function drawFood() {
    /**
     * Tạo food element
     */
    const foodElement = document.createElement('div');
    foodElement.className = 'food';

    /**
     * Đặt vị trí của food element dựa trên tọa độ x và y của thức ăn
     */
    foodElement.style.gridColumn = food.x;
    foodElement.style.gridRow = food.y;

    /**
     * Thêm food element vào board
     */
    board.appendChild(foodElement);
};

/**
 * Tạm ẩn màn hình start game
 */
instructionText.style.display = 'none';
logo.style.display = 'none';

/**
 * ----- Test, debug ở đây -----
 */
draw();