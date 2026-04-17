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
 * Định nghĩa biến cho rắn
 * Ở đây chúng ta sẽ lưu trữ vị trí của rắn dưới dạng một mảng các đối tượng, 
 * mỗi đối tượng có thuộc tính x và y đại diện cho vị trí của một đoạn của rắn trên lưới. 
 * Ban đầu, rắn sẽ bắt đầu ở vị trí (10, 10) trên lưới.
 */
let snake = [{ x: 10, y: 10 }];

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
 * Vẽ thức ăn
 */
function drawFood() {
    console.log('Viết logic để vẽ thức ăn ở đây');
};

/**
 * ----- Test, debug ở đây -----
 */

/**
 * Tạm ẩn màn hình start game
 */
instructionText.style.display = 'none';
logo.style.display = 'none';

draw();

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
 * Định nghĩa biến cho thức ăn
 */
let food = generateFood();
/**
 * Biến quản lý tốc độ và vòng lặp game (Task #6)
 */
let gameInterval;
let gameSpeedDelay = 200;
let gameStarted = false;
/**
 * Biến lưu trữ hướng di chuyển của rắn (Task #8)
 */
let direction = 'right'; // Mặc định vô game là đi sang phải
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
 * Hàm tăng tốc độ game khi ăn mồi thành công (Task #6)
 */
function increaseSpeed() {
  if (gameSpeedDelay > 150) {
    gameSpeedDelay -= 5;
  } else if (gameSpeedDelay > 100) {
    gameSpeedDelay -= 3;
  } else if (gameSpeedDelay > 50) {
    gameSpeedDelay -= 2;
  } else if (gameSpeedDelay > 25) {
    gameSpeedDelay -= 1;
  }
}
/**
 * Đoạn code xử lý logic ĂN MỒI THÀNH CÔNG (Task #6)
 * LƯU Ý: Đoạn này sau này sẽ được ghép vào bên trong hàm move() của rắn
 */
function logicAnMoi(head) {
  // Nếu tọa độ đầu rắn trùng với tọa độ thức ăn
  if (head.x === food.x && head.y === food.y) {
    food = generateFood(); // 1. Sinh ra thức ăn mới
    increaseSpeed();       // 2. Tăng tốc độ game
    
    // 3. Cập nhật lại vòng lặp game với tốc độ mới
    clearInterval(gameInterval); 
    gameInterval = setInterval(() => {
      // Gọi các hàm di chuyển, kiểm tra va chạm và vẽ lại game
      // move(); 
      // checkCollision();
      draw();
    }, gameSpeedDelay);
  } else {
    // Nếu không ăn mồi, cắt đuôi để rắn di chuyển tới (không dài ra)
    snake.pop(); 
  }
}
// Start game function
function startGame() {
  gameStarted = true; // Keep track of a running game
  instructionText.style.display = 'none';
  logo.style.display = 'none';
  gameInterval = setInterval(() => {
    // move();  // Tạm ẩn chờ nhóm gộp code
    // checkCollision(); // Tạm ẩn chờ nhóm gộp code
    draw();
  }, gameSpeedDelay);
}
// Keypress event listener
// Keypress event listener (Cập nhật thêm điều khiển mũi tên - Task #8)
function handleKeyPress(event) {
  // Nếu game chưa bắt đầu và người chơi bấm phím Space -> Bắt đầu game
  if (
    (!gameStarted && event.code === 'Space') ||
    (!gameStarted && event.key === ' ')
  ) {
    startGame();
  } else {
    // Nếu game ĐANG CHẠY, lắng nghe 4 phím mũi tên để đổi hướng rắn
    switch (event.key) {
      case 'ArrowUp':
        direction = 'up';
        break;
      case 'ArrowDown':
        direction = 'down';
        break;
      case 'ArrowLeft':
        direction = 'left';
        break;
      case 'ArrowRight':
        direction = 'right';
        break;
    }
  }
}
document.addEventListener('keydown', handleKeyPress);