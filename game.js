const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 600;

let player;
let obstacles;
let gameOver;
let score;
let keys = {};

const resetBtn = document.getElementById("resetBtn");

// 🔊 Cargar sonidos
let bgMusic = new Audio("bg-music.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.3;

let gameOverSound = new Audio("gameover.mp3");

// Reiniciar el juego
function resetGame() {
    player = {
        x: canvas.width / 2 - 20,
        y: canvas.height - 60,
        width: 40,
        height: 40,
        speed: 5
    };

    obstacles = [];
    gameOver = false;
    score = 0;

    resetBtn.style.display = "none";

    bgMusic.currentTime = 0;
    bgMusic.play();

    loop();
}

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

function createObstacle() {
    let size = Math.random() * 40 + 20;
    let x = Math.random() * (canvas.width - size);
    obstacles.push({ x, y: -size, width: size, height: size, speed: 3 });
}

setInterval(createObstacle, 900);

function update() {
    if (keys["ArrowLeft"] && player.x > 0) player.x -= player.speed;
    if (keys["ArrowRight"] && player.x + player.width < canvas.width) player.x += player.speed;

    obstacles.forEach(ob => {
        ob.y += ob.speed;

        if (
            player.x < ob.x + ob.width &&
            player.x + player.width > ob.x &&
            player.y < ob.y + ob.height &&
            player.y + player.height > ob.y
        ) {
            gameOver = true;
        }
    });

    score++;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#4cc9f0";
    ctx.fillRect(player.x, player.y, player.width, player.height);

    ctx.fillStyle = "#ef233c";
    obstacles.forEach(ob => ctx.fillRect(ob.x, ob.y, ob.width, ob.height));

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 25);
}

function loop() {
    if (!gameOver) {
        update();
        draw();
        requestAnimationFrame(loop);
    } else {
        bgMusic.pause();
        gameOverSound.play();

        ctx.fillStyle = "white";
        ctx.font = "40px Arial";
        ctx.fillText("Game Over", 100, 280);

        ctx.font = "25px Arial";
        ctx.fillText("Final Score: " + score, 120, 330);

        resetBtn.style.display = "block";
    }
}

resetBtn.addEventListener("click", resetGame);

// Iniciar juego al cargar
resetGame();
