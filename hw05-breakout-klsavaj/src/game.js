
/**
 * Breakout Game Logic
 * Based on MDN Canvas Workshop
 * 
 * Features:
 * - Encapsulated Game Class
 * - Start/Restart functionality
 * - Fixed paddle tracking
 */

export class BreakoutGame {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.error(`Canvas element with id '${canvasId}' not found.`);
            return;
        }
        this.ctx = this.canvas.getContext("2d");

        // Configuration
        this.ballRadius = 10;
        this.paddleHeight = 10;
        this.paddleWidth = 75;
        this.brickRowCount = 3;
        this.brickColumnCount = 5;
        this.brickWidth = 75;
        this.brickHeight = 20;
        this.brickPadding = 10;
        this.brickOffsetTop = 30;
        this.brickOffsetLeft = 30;

        // Initial state values
        this.x = this.canvas.width / 2;
        this.y = this.canvas.height - 30;
        this.dx = 2;
        this.dy = -2;
        this.paddleX = (this.canvas.width - this.paddleWidth) / 2;
        this.score = 0;
        this.lives = 3;

        this.rightPressed = false;
        this.leftPressed = false;
        this.bricks = [];

        this.animationId = null;
        this.isRunning = false;

        // Bind event handlers to maintain 'this' context
        this.keyDownHandler = this.keyDownHandler.bind(this);
        this.keyUpHandler = this.keyUpHandler.bind(this);
        this.mouseMoveHandler = this.mouseMoveHandler.bind(this);
        this.draw = this.draw.bind(this);

        // Setup input listeners once
        this.setupInputs();

        // Initial setup
        this.initBricks();
        this.draw(); // Draw initial frame
        this.drawMessage("Press 'Start Game' to play");
    }

    setupInputs() {
        document.addEventListener("keydown", this.keyDownHandler, false);
        document.addEventListener("keyup", this.keyUpHandler, false);
        document.addEventListener("mousemove", this.mouseMoveHandler, false);
    }

    // DRY: Helper function for circle drawing
    drawCircle(x, y, radius, color = "#0095DD") {
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fillStyle = color;
        this.ctx.fill();
        this.ctx.closePath();
    }

    // DRY: Helper function for rectangle drawing
    drawRect(x, y, width, height, color = "#0095DD") {
        this.ctx.beginPath();
        this.ctx.rect(x, y, width, height);
        this.ctx.fillStyle = color;
        this.ctx.fill();
        this.ctx.closePath();
    }

    // DRY: Helper function for text drawing
    drawText(text, x, y, font = "16px Arial", color = "#0095DD") {
        this.ctx.font = font;
        this.ctx.fillStyle = color;
        this.ctx.fillText(text, x, y);
    }

    initBricks() {
        this.bricks = [];
        for (let c = 0; c < this.brickColumnCount; c++) {
            this.bricks[c] = [];
            for (let r = 0; r < this.brickRowCount; r++) {
                this.bricks[c][r] = { x: 0, y: 0, status: 1 };
            }
        }
    }

    keyDownHandler(e) {
        if (e.key === "Right" || e.key === "ArrowRight") {
            this.rightPressed = true;
        } else if (e.key === "Left" || e.key === "ArrowLeft") {
            this.leftPressed = true;
        }
    }

    keyUpHandler(e) {
        if (e.key === "Right" || e.key === "ArrowRight") {
            this.rightPressed = false;
        } else if (e.key === "Left" || e.key === "ArrowLeft") {
            this.leftPressed = false;
        }
    }

    mouseMoveHandler(e) {
        // Fix paddle tracking offset bug using getBoundingClientRect
        const rect = this.canvas.getBoundingClientRect();
        const relativeX = e.clientX - rect.left;

        if (relativeX > 0 && relativeX < this.canvas.width) {
            this.paddleX = relativeX - this.paddleWidth / 2;
        }
    }

    collisionDetection() {
        for (let c = 0; c < this.brickColumnCount; c++) {
            for (let r = 0; r < this.brickRowCount; r++) {
                const b = this.bricks[c][r];
                if (b.status === 1) {
                    if (this.x > b.x && this.x < b.x + this.brickWidth && this.y > b.y && this.y < b.y + this.brickHeight) {
                        this.dy = -this.dy;
                        b.status = 0;
                        this.score++;
                        if (this.score === this.brickRowCount * this.brickColumnCount) {
                            this.stopGame("YOU WIN, CONGRATS!");
                        }
                    }
                }
            }
        }
    }

    drawBricks() {
        for (let c = 0; c < this.brickColumnCount; c++) {
            for (let r = 0; r < this.brickRowCount; r++) {
                if (this.bricks[c][r].status === 1) {
                    const brickX = (c * (this.brickWidth + this.brickPadding)) + this.brickOffsetLeft;
                    const brickY = (r * (this.brickHeight + this.brickPadding)) + this.brickOffsetTop;
                    this.bricks[c][r].x = brickX;
                    this.bricks[c][r].y = brickY;
                    this.drawRect(brickX, brickY, this.brickWidth, this.brickHeight);
                }
            }
        }
    }

    draw() {


        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawBricks();
        this.drawCircle(this.x, this.y, this.ballRadius); // Ball
        this.drawRect(this.paddleX, this.canvas.height - this.paddleHeight, this.paddleWidth, this.paddleHeight); // Paddle
        this.drawText(`Score: ${this.score}`, 8, 20);
        this.drawText(`Lives: ${this.lives}`, this.canvas.width - 65, 20);

        if (!this.isRunning) return;

        this.collisionDetection();

        // Wall collisions
        if (this.x + this.dx > this.canvas.width - this.ballRadius || this.x + this.dx < this.ballRadius) {
            this.dx = -this.dx;
        }

        if (this.y + this.dy < this.ballRadius) {
            this.dy = -this.dy;
        } else if (this.y + this.dy > this.canvas.height - this.ballRadius) {
            if (this.x > this.paddleX && this.x < this.paddleX + this.paddleWidth) {
                this.dy = -this.dy;
            } else {
                this.lives--;
                if (!this.lives) {
                    this.stopGame("GAME OVER");
                    return; // Stop execution
                } else {
                    // Reset ball and paddle position
                    this.x = this.canvas.width / 2;
                    this.y = this.canvas.height - 30;
                    this.dx = 2;
                    this.dy = -2;
                    this.paddleX = (this.canvas.width - this.paddleWidth) / 2;
                }
            }
        }

        // Paddle movement
        if (this.rightPressed && this.paddleX < this.canvas.width - this.paddleWidth) {
            this.paddleX += 7;
        } else if (this.leftPressed && this.paddleX > 0) {
            this.paddleX -= 7;
        }

        this.x += this.dx;
        this.y += this.dy;

        this.animationId = requestAnimationFrame(this.draw);
    }

    startGame() {
        // Reset game state if it was ended
        if (!this.isRunning) {
            // If game over (lives 0 or win), full reset
            if (this.lives === 0 || this.score === this.brickRowCount * this.brickColumnCount) {
                this.score = 0;
                this.lives = 3;
                this.initBricks();
                this.x = this.canvas.width / 2;
                this.y = this.canvas.height - 30;
                this.dx = 2;
                this.dy = -2;
                this.paddleX = (this.canvas.width - this.paddleWidth) / 2;
            }

            this.isRunning = true;
            this.draw();
        }
    }

    stopGame(message) {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        // Clear and draw message
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.drawMessage(message);
    }

    destroy() {
        this.stopGame("Destroyed");
        document.removeEventListener("keydown", this.keyDownHandler);
        document.removeEventListener("keyup", this.keyUpHandler);
        document.removeEventListener("mousemove", this.mouseMoveHandler);
    }

    drawMessage(text) {
        this.ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
        this.ctx.font = "24px Arial";
        this.ctx.fillStyle = "#0095DD";
        this.ctx.textAlign = "center";
        this.ctx.fillText(text, this.canvas.width / 2, this.canvas.height / 2);
        this.ctx.textAlign = "left"; // reset
    }
}
