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
 * Truy suất phần tử score từ HTML để hiển thị điểm số hiện tại của người chơi.
 */
const score = document.getElementById('score');

/**
 * Truy suất phần tử highScoreText từ HTML để hiển thị điểm số cao nhất của người chơi.
 */
const highScoreText = document.getElementById('highScore');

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
 * Định nghĩa biến cho hướng di chuyển của rắn, ban đầu là 'right' (đi sang phải)
 */
let direction = 'right';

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
 * Biến lưu trữ điểm số cao nhất của người chơi, ban đầu là 0
 */
let highScore = 0;

/**
 * Vẽ chương trình
 */
function draw() {
  board.innerHTML = '';
  drawSnake();
  drawFood();
  updateScore();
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
    if (gameStarted == false) {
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
 * Tăng tốc độ của game khi rắn ăn thức ăn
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
 * Logic di chuyển của rắn 
 */
function moveSnake() {
  // 1. Lấy tọa độ của đầu rắn hiện tại (copy ra để không đè mảng gốc)
  const head = { ...snake[0] };

  // 2. Tính toán tọa độ cái đầu mới tiến tới 1 ô dựa theo hướng đi
  switch (direction) {
    case 'up':
      head.y--;
      break;
    case 'down':
      head.y++;
      break;
    case 'left':
      head.x--;
      break;
    case 'right':
      head.x++;
      break;
  }

  // 3. Gắn cái đầu mới này vô phía trước con rắn
  snake.unshift(head);

  // 4. Kiểm tra xem cái đầu mới có đập trúng cục mồi không?
  if (head.x === food.x && head.y === food.y) {
    // NẾU ĂN TRÚNG MỒI:
    food = generateFood(); // Tạo cục mồi mới
    increaseSpeed();       // Tăng tốc độ game lên

    // Reset lại vòng lặp game để nó chạy theo tốc độ mới
    clearInterval(gameInterval);
    gameInterval = setInterval(() => {
      moveSnake();
      checkCollision();
      draw();
    }, gameSpeedDelay);
  } else {
    // NẾU KHÔNG ĂN MỒI: Cắt bớt cái đuôi cũ đi để rắn di chuyển tới (không bị dài ra)
    snake.pop();
  }
}
/**
 * Cập nhật điểm số và high score khi rắn ăn thức ăn hoặc khi game kết thúc
 */
function updateHighScore() {
  /**
   * Điểm số hiện tại được tính bằng độ dài của rắn trừ đi 1 (vì đoạn đầu tiên của rắn không được tính vào điểm số).
   */
  const currentScore = snake.length - 1;

  /**
   * Nếu điểm số hiện tại lớn hơn high score, chúng ta sẽ cập nhật high score và hiển thị nó trên giao diện người dùng. High score sẽ được hiển thị dưới dạng một chuỗi có 3 chữ số, với các số 0 được thêm vào đầu nếu cần thiết để đảm bảo rằng nó luôn có 3 chữ số.
   */
  if (currentScore > highScore) {
    highScore = currentScore;
    highScoreText.textContent = highScore.toString().padStart(3, '0');
  }

  /**
   * Khi cập nhật điểm số và high score, chúng ta sẽ hiển thị phần tử highScoreText để người chơi có thể thấy điểm số hiện tại và high score của mình.
   */
  highScoreText.style.display = 'block';
}

/**
 * Hàm dừng game khi rắn va chạm với tường hoặc chính nó
 */
function stopGame() {
  /**
   * Khi dừng game, chúng ta sẽ xóa interval của game để ngừng cập nhật trạng thái của game.
   */
  clearInterval(gameInterval);

  /**
   * Đặt biến gameStarted thành false để cho biết rằng game đã kết thúc.
   */
  gameStarted = false;

  /**
   * Khi game kết thúc, chúng ta sẽ hiển thị lại phần tử instructionText và logo để người chơi có thể bắt đầu lại game nếu muốn.
   */
  instructionText.style.display = 'block';
  logo.style.display = 'block';
}

/**
 * Hàm cập nhật điểm số hiển thị trên giao diện người dùng
 */
function updateScore() {
  /**
   * Điểm số hiện tại được tính bằng độ dài của rắn trừ đi 1 (vì đoạn đầu tiên của rắn không được tính vào điểm số).
   */
  const currentScore = snake.length - 1;

  /**
   * Cập nhật điểm số hiển thị trên giao diện người dùng bằng cách chuyển đổi điểm số thành một chuỗi có 3 chữ số, với các số 0 được thêm vào đầu nếu cần thiết để đảm bảo rằng nó luôn có 3 chữ số. Điểm số sẽ được hiển thị trong phần tử score.
   */
  score.textContent = currentScore.toString().padStart(3, '0');
}

/**
 * Hàm reset game khi rắn va chạm với tường hoặc chính nó
 */
function resetGame() {
  /**
   * Khi reset game, chúng ta sẽ cập nhật điểm số và high score bằng cách gọi hàm updateHighScore() để đảm bảo rằng điểm số và high score được cập nhật chính xác trước khi game được reset lại.
   * Điều này sẽ giúp người chơi theo dõi điểm số của mình và cố gắng vượt qua high score trong các lần chơi tiếp theo.
   */
  updateHighScore();

  /**
   * Khi reset game, chúng ta sẽ dừng game bằng cách gọi hàm stopGame() để ngừng cập nhật trạng thái của game và hiển thị lại phần tử instructionText và logo.
   */
  stopGame();

  /**
   * Khi reset game
   * - Chúng ta sẽ đặt lại vị trí của rắn về vị trí ban đầu (10, 10)
   * - Tạo một thức ăn mới, đặt lại hướng di chuyển về 'right'
   * - Đặt lại tốc độ của game về giá trị ban đầu (200ms)
   */
  snake = [{ x: 10, y: 10 }];
  food = generateFood();
  direction = 'right';
  gameSpeedDelay = 200;

  /**
   * Cập nhật điểm số hiển thị trên giao diện người dùng sau khi reset game để phản ánh điểm số mới (sẽ là 0 sau khi reset game). Điểm số sẽ được hiển thị trong phần tử score.
   */
  updateScore();
}

/**
 * Kiểm tra va chạm của rắn với tường hoặc chính nó
 */
function checkCollision() {
  /**
   * Đầu tiên, chúng ta sẽ lấy vị trí của đầu rắn để kiểm tra va chạm.
   */
  const head = snake[0];

  /**
   * Kiểm tra va chạm với tường: Nếu đầu rắn vượt ra ngoài giới hạn của grid (x < 1, x > gridSize, y < 1, y > gridSize), chúng ta sẽ kết thúc game bằng cách gọi hàm resetGame().
   */
  if (head.x < 1 || head.x > gridSize || head.y < 1 || head.y > gridSize) {
    resetGame();
  }

  /**
   * Kiểm tra va chạm với chính nó: Chúng ta sẽ lặp qua tất cả các đoạn của rắn (bắt đầu từ đoạn thứ hai) và kiểm tra xem đầu rắn có trùng với bất kỳ đoạn nào khác của rắn hay không. Nếu có, chúng ta sẽ kết thúc game bằng cách gọi hàm resetGame().
   */
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      resetGame();
    }
  }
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
  if (gameStarted === true) {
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