# uit-snake

## Bài tập snake game

### Môn học: Kỹ năng nghề nghiệp

### Giảng viên hướng dẫn: ThS. Nguyễn Văn Toàn

### Thành viên nhóm
- Ngô Đình Lộc (MSSV: 25730123, Email: 25730123@ms.uit.edu.vn)
- Phạm Ngọc Tú Quyên (MSSV: 25730139, Email: 25730139@ms.uit.edu.vn)
- Đỗ Cao Quỳnh Lan (MSSV: 25730121, Email: 25730121@ms.uit.edu.vn)

## Snake Game - High Level Requirements
### 1. Game Components (Hiển thị)

#### 1.1 Map (Bản đồ)
Hiển thị lưới ô vuông (grid) làm khu vực chơi
Kích thước map cố định hoặc có thể cấu hình
Biên giới map rõ ràng để người chơi nhận biết

#### 1.2 Rắn (Snake)
Hiển thị thân rắn gồm nhiều đốt nối tiếp nhau
Đầu rắn có thể phân biệt với thân
Rắn di chuyển liên tục theo hướng hiện tại
Hướng di chuyển: lên, xuống, trái, phải (điều khiển bằng bàn phím)

#### 1.3 Đồ ăn (Food)
Hiển thị vị trí đồ ăn ngẫu nhiên trên map
Đồ ăn xuất hiện ở vị trí không trùng với thân rắn
Khi rắn ăn đồ ăn: thân dài ra + tăng điểm

### 2. Game Over Conditions (Điều kiện thua)

#### 2.1 Đâm vào chính mình
Kiểm tra va chạm giữa đầu rắn và các đốt thân còn lại
Game kết thúc khi đầu rắn trùng vị trí với bất kỳ đốt thân nào

#### 2.2 Đâm vào tường
Kiểm tra vị trí đầu rắn có vượt quá biên giới map không
Game kết thúc khi đầu rắn chạm/vượt qua tường

#### 2.3 Màn hình Game Over
Hiển thị thông báo "Game Over"
Hiển thị điểm hiện tại
Hiển thị điểm cao nhất (high score)
Có option chơi lại (Restart)

### 3. Hệ thống điểm (Scoring System)

#### 3.1 Điểm hiện tại (Current Score)
Lưu điểm trong phiên chơi hiện tại
Tăng điểm khi rắn ăn đồ ăn
Hiển thị trong lúc chơi (HUD)
Reset về 0 khi chết/chơi lại

#### 3.2 Điểm cao nhất (High Score)
Lưu điểm cao nhất đạt được.
Cập nhật khi điểm hiện tại > điểm cao nhất
Hiển thị trên màn hình chính và màn hình Game Over
Không reset khi chết

### 4. Game Flow (Luồng game)

Start → Start Screen → Press 'space' button →  Playing → (Eat Food → +Score) 
       → (Collision → Game Over → Show Score/High Score → Restart?)

## Công nghệ
- HTML
- CSS
- Javascript

## Hướng dẫn chạy chương trình ở môi trường local

### Bước 1: Cài phần mềm VS Code để hỗ trợ việc phát triển
https://code.visualstudio.com/download

### Bước 2: Cài extension Live Server trên VS Code để chạy code

<img src="./docs/images/live-server-installation.jpeg" alt="live-server" width="60%">


https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer

 <video src="./docs/videos/run-live-server.mov" controls width="60%">
</video>

## Truy cập vào đường link bên dưới để trải nghiệm thử snake game

https://xxdanielngoxx.github.io/uit-snake/