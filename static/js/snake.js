document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('rsgGameCanvas');
    const ctx = canvas.getContext('2d');
    const startButton = document.getElementById('rsgStartButton');
    const scoreEl = document.getElementById('rsgScore');
    const highScoreEl = document.getElementById('rsgHighScore');
    const gameOverMessageEl = document.getElementById('rsgGameOverMessage');
    const instructionsEl = document.getElementById('rsgInstructions');

    // Add class to body for specific page styling
    if (document.querySelector('.rsg-game-container')) {
        document.body.classList.add('rsg-active-page');
    }

    const gridSize = 20; // Size of each grid cell (and snake segment/food)
    canvas.width = 400;
    canvas.height = 400;
    const tileCountX = canvas.width / gridSize;
    const tileCountY = canvas.height / gridSize;

    let snake, food, score, highScore, dx, dy, gameLoopTimeout, gameRunning;
    const SNAKE_COLOR = '#aca79d';
    const FOOD_COLOR = '#cf9246'; // Tomato red
    const INITIAL_SPEED = 150; // Milliseconds per update, lower is faster
    let currentSpeed = INITIAL_SPEED;

    function initGame() {
        snake = [{ x: Math.floor(tileCountX / 2), y: Math.floor(tileCountY / 2) }]; // Start in middle
        dx = 1; // Initial direction: right
        dy = 0;
        score = 0;
        currentSpeed = INITIAL_SPEED;
        highScore = localStorage.getItem('rsgHighScore') || 0;
        updateScoreDisplay();
        spawnFood();
        gameRunning = true;
        gameOverMessageEl.style.display = 'none';
        startButton.textContent = 'Restart Game';
        startButton.style.display = 'none'; // Hide during gameplay
        instructionsEl.style.display = 'block';
        if (gameLoopTimeout) clearTimeout(gameLoopTimeout);
        gameLoop();
    }

    function spawnFood() {
        food = {
            x: Math.floor(Math.random() * tileCountX),
            y: Math.floor(Math.random() * tileCountY)
        };
        // Ensure food doesn't spawn on snake
        for (let segment of snake) {
            if (segment.x === food.x && segment.y === food.y) {
                spawnFood(); // Recursively call if conflict
                return;
            }
        }
    }

    function updateScoreDisplay() {
        scoreEl.textContent = score;
        highScoreEl.textContent = highScore;
    }

    function drawRect(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x * gridSize, y * gridSize, w, h);
    }

    function drawGame() {
        // Clear canvas
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        if (!snake) return;

        // Draw snake
        if (snake !== undefined) snake.forEach(segment => drawRect(segment.x, segment.y, gridSize - 1, gridSize - 1, SNAKE_COLOR));

        // Draw food
        if (food !== undefined) drawRect(food.x, food.y, gridSize -1 , gridSize -1, FOOD_COLOR);
    }

    function moveSnake() {
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };
        snake.unshift(head); // Add new head

        // Check if snake ate food
        if (head.x === food.x && head.y === food.y) {
            score++;
            if (score > highScore) {
                highScore = score;
                localStorage.setItem('rsgHighScore', highScore);
            }
            updateScoreDisplay();
            spawnFood();
            // Increase speed slightly
            if (currentSpeed > 60) currentSpeed -= 3; // Speed up, but cap it
        } else {
            snake.pop(); // Remove tail if no food eaten
        }
    }

    function checkCollision() {
        const head = snake[0];
        // Wall collision
        if (head.x < 0 || head.x >= tileCountX || head.y < 0 || head.y >= tileCountY) {
            return true;
        }
        // Self-collision
        for (let i = 1; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                return true;
            }
        }
        return false;
    }

    function gameOver() {
        gameRunning = false;
        gameOverMessageEl.style.display = 'block';
        startButton.textContent = 'Play Again';
        startButton.style.display = 'block';
        instructionsEl.style.display = 'none';
    }

    function gameLoop() {
        if (!gameRunning) return;

        moveSnake();
        if (checkCollision()) {
            gameOver();
            return;
        }
        drawGame();

        gameLoopTimeout = setTimeout(gameLoop, currentSpeed);
    }

    document.addEventListener('keydown', (e) => {
        const key = e.key.toLowerCase();
        if ((key === 'arrowup' || key === 'w') && dy === 0) { dx = 0; dy = -1; }
        else if ((key === 'arrowdown' || key === 's') && dy === 0) { dx = 0; dy = 1; }
        else if ((key === 'arrowleft' || key === 'a') && dx === 0) { dx = -1; dy = 0; }
        else if ((key === 'arrowright' || key === 'd') && dx === 0) { dx = 1; dy = 0; }
    });

    startButton.addEventListener('click', initGame);

    // Initialize display of high score on page load
    highScoreEl.textContent = localStorage.getItem('rsgHighScore') || 0;
    drawGame(); // Draw initial empty board or placeholder state
});