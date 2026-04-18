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
 * Biến kiểm tra xem game đã bắt đầu chưa
 */
let gameStarted = false;

/**
 * Biến lưu trữ interval của game, sẽ được sử dụng để cập nhật trạng thái của game theo thời gian
 */
let gameInterval;

/**
 * Biến lưu trữ tốc độ của game, được sử dụng để xác định khoảng thời gian giữa các lần cập nhật trạng thái của game.
 */
let gameSpeedDelay = 200;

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
    if (startGame == false) {
      return;
    }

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
 * Logic di chuyển của rắn
 */
function moveSnake() {
  console.log('Moving snake...');
}

/**
 * Kiểm tra va chạm của rắn với tường hoặc chính nó
 */
function checkCollision() {
  console.log('Checking collision...');
}

function startGame() {
  /**
   * Khi bắt đầu game, chúng ta sẽ đặt biến gameStarted thành true để cho biết rằng game đã bắt đầu.
   */
  gameStarted = true;

  /**
   * Khi game bắt đầu, chúng ta sẽ ẩn phần tử instructionText và logo để làm sạch giao diện chơi game.
   */
  instructionText.style.display = 'none';
  logo.style.display = 'none';

  /**
   * Sau đó, chúng ta sẽ thiết lập một interval để liên tục cập nhật trạng thái của game.
   */
  gameInterval = setInterval(() => {
    
    /**
     * Trong mỗi lần cập nhật, chúng ta sẽ gọi hàm moveSnake để di chuyển rắn
     */
    moveSnake();

    /**
     * Sau khi di chuyển rắn, chúng ta sẽ kiểm tra va chạm bằng cách gọi hàm checkCollision. Nếu rắn va chạm với tường hoặc chính nó, chúng ta sẽ kết thúc game.
     */
    checkCollision();

    /**
     * Cuối cùng, chúng ta sẽ gọi hàm draw để vẽ lại trạng thái của game.
     */
    draw();
  }, gameSpeedDelay);
}


/**
 * Xử lý sự kiện nhấn phím
 */
function handleKeyPress(event) {

  /**
   * Nếu game đã bắt đầu, chúng ta sẽ kiểm tra phím nào được nhấn và cập nhật hướng di chuyển của rắn tương ứng.
   */
  if (startGame === true) {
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

    return;
  } else {
    /**
     * Nếu game chưa bắt đầu, chúng ta sẽ kiểm tra xem phím nhấn có phải là phím Space hay không.
     */
    if (event.code === 'Space' || event.key === ' ') {
      startGame();
    }
  }
}

/**
 * Hàm khởi tạo game, thiết lập sự kiện bàn phím để điều khiển rắn
 */
function init() {
  document.addEventListener('keydown', handleKeyPress);
}

/** Initialize the game */
init();