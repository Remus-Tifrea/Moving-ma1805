let PlayerX = 0;
let PlayerY = 360;
let playerHeight = 40;
let playerWidth = 40;
let playerSpeed = 5;

let CanvasWidth;
let CanvasHeight;

let finishX;
let finishY = 20;
let finishWidth = 160;
let finishHeight = 35;

let currentLevel = 1;
let maxLevels = 3;
let gameState = "start"; 
let deaths = 0;

let obstacles = [];
let startBgImg;
let level1BgImg;
let level2BgImg;
let level3BgImg;
let winBgImg;
// This is what allows for images to be loaded into the game.

let level1Sound;
let level2Sound;
let level3Sound;
// This is what allows sound to be loaded into each level of the game.

function setup() {
CanvasWidth = windowWidth;
CanvasHeight = windowHeight;
createCanvas(CanvasWidth, CanvasHeight);

startBgImg = loadImage("assets/design2.jpg");
level1BgImg = loadImage("assets/DOWN.png");
level2BgImg = loadImage("assets/HORROR.png");
level3BgImg = loadImage("assets/SKULL.png");
winBgImg = loadImage("assets/SLEEP.png");

level1Sound = loadSound("assets/inthewalls.mp3");
level2Sound = loadSound("assets/chourtship.mp3");
level3Sound = loadSound("assets/purplefalling.mp3");

setupLevelObstacles(currentLevel);
resetPlayerPosition();
}
// This makes it so the player has to restart the level if obtscales are hit.

function stopAllLevelMusic() {
if (level1Sound && level1Sound.isPlaying()) level1Sound.stop();
if (level2Sound && level2Sound.isPlaying()) level2Sound.stop();
if (level3Sound && level3Sound.isPlaying()) level3Sound.stop();
}

// When the player progresses to the next level, this stops the music for the current level and starts the music for the next level.

function playLevelMusic(level) {
stopAllLevelMusic();

let track = null;
if (level === 1) track = level1Sound;
else if (level === 2) track = level2Sound;
else if (level === 3) track = level3Sound;

// Links each file to level its designed to play for. The music will loop until the player either dies or completes the level.

if (track && track.isLoaded()) {
track.setVolume(0.4); 
track.loop();
}
}

// Sorts how loud the music is and also keeping the sound looped 

function startGame() {
currentLevel = 1;
deaths = 0;
gameState = "playing";
setupLevelObstacles(currentLevel);
resetPlayerPosition();
playLevelMusic(currentLevel);
}

// This is what starts the game and resets the level and then deaths to 0. It also plays the music for the level.

function setupLevelObstacles(level) {
  if (level === 1) {
  //Objects for level 1 are stationary and do not move. The player must avoid them to reach the finish line.
obstacles = [
{
x: CanvasWidth / 8,
y: (CanvasHeight * 2) / 3,
w: CanvasWidth / 3,
h: CanvasHeight / 6,
speedX: 0,
},
{
x: (CanvasWidth * 4) / 7,
y: (CanvasHeight * 5) / 9,
w: CanvasWidth / 2.6,
h: CanvasHeight / 7,
speedX: 0,
},
{
x: CanvasWidth / 7,
y: (CanvasHeight * 3) / 8,
w: CanvasWidth / 3.2,
h: CanvasHeight / 7,
speedX: 0,
},
{
x: CanvasWidth / 2,
y: CanvasHeight / 4.5,
w: CanvasWidth / 2.8,
h: CanvasHeight / 8,
speedX: 0,
},
];
} else if (level === 2) {
// Objects for level 2 now move horizontally across the screen. The player must time their movements to avoid them and reach the finish line.    
obstacles = [
{
x: CanvasWidth / 8,
y: (CanvasHeight * 3) / 4,
w: CanvasWidth / 3,
h: CanvasHeight / 9,
speedX: 2,
},
{
x: (CanvasWidth * 4) / 7,
y: (CanvasHeight * 5) / 9,
w: CanvasWidth / 3,
h: CanvasHeight / 9,
speedX: -2,
},
{
x: CanvasWidth / 4,
y: CanvasHeight / 3,
w: CanvasWidth / 3,
h: CanvasHeight / 10,
speedX: 2,
},
];
} else if (level === 3) {
// Objects for level 3 move a lot faster and are harder to dodge. This requires for more concentration to beat.    
obstacles = [
{
x: CanvasWidth / 5,
y: (CanvasHeight * 3) / 4,
w: CanvasWidth / 3,
h: CanvasHeight / 9,
speedX: 5,
},
{
x: (CanvasWidth * 3) / 7,
y: (CanvasHeight * 5) / 9,
w: CanvasWidth / 3,
h: CanvasHeight / 9,
speedX: -5,
},
{
x: CanvasWidth / 6,
y: (CanvasHeight * 3) / 8,
w: CanvasWidth / 3,
h: CanvasHeight / 10,
speedX: 6,
},
{
x: (CanvasWidth * 4) / 9,
y: CanvasHeight / 5,
w: CanvasWidth / 3,
h: CanvasHeight / 10,
speedX: -6,
},
];
}
}

function resetPlayerPosition() {
finishX = CanvasWidth / 2 - finishWidth / 2;
PlayerX = CanvasWidth / 2 - playerWidth / 2;
PlayerY = CanvasHeight - playerHeight - 10;
}
// Centres the finish zone and player horizontally, placing the player near the bottom edge

function draw() {
background(220);

if (gameState === "start") {
drawStartScreen();
return;
}

if (gameState === "won") {
drawWinScreen();
return;
}
// Show the start or win screen

drawLevelBackground();
handleMovement();
updateObstacles();
drawFinishLine();
drawObstacles();
player();
drawHud();
checkObstacleCollisions();
checkFinish();
}

// This is the main draw loop that handles the game state as it draws the background, player, obstacles, finish line, and HUD.

function drawLevelBackground() {
let activeBg = null;

if (currentLevel === 1) {
activeBg = level1BgImg;
} else if (currentLevel === 2) {
activeBg = level2BgImg;
} else if (currentLevel === 3) {
activeBg = level3BgImg;
}

// Assorts the background image to the level that is currently being played. 

if (activeBg) {
image(activeBg, 0, 0, CanvasWidth, CanvasHeight);

fill(220, 120);
noStroke();
rect(0, 0, CanvasWidth, CanvasHeight);
}
}

// Adds a semi-transparent overlay to make the game elements more visible.

function drawStartScreen() {
if (startBgImg) {
image(startBgImg, 0, 0, CanvasWidth, CanvasHeight);

fill(220, 150);
noStroke();
rect(0, 0, CanvasWidth, CanvasHeight);
} else {
background(220);
}

 // Draws the start screen with the game title and instructions.

fill(20);
noStroke();
textAlign(CENTER, CENTER);

textSize(40);
text("THE EASY GAME...OR IS IT?", CanvasWidth / 2, CanvasHeight / 2 - 50);

textSize(18);
text(
"Use Arrow Keys to reach FINISH LINE. Avoid the big red blocks!",
CanvasWidth / 2,
CanvasHeight / 2 + 5
);

textSize(20);
text("Press SPACE to Start", CanvasWidth / 2, CanvasHeight / 2 + 55);
}

// Draws the HUD showing the current level and number of deaths.

function drawHud() {
fill(20);
noStroke();
textAlign(LEFT, TOP);
textSize(20);
text("Level " + currentLevel + " / " + maxLevels, 20, 20);
text("Deaths: " + deaths, 20, 48);

textAlign(RIGHT, TOP);
textSize(15);
text("Press R to Restart", CanvasWidth - 20, 20);
}

// Draws the win screen with the total number of deaths and instructions to restart the game.

function drawWinScreen() {
if (winBgImg) {
image(winBgImg, 0, 0, CanvasWidth, CanvasHeight);

fill(220, 150);
noStroke();
rect(0, 0, CanvasWidth, CanvasHeight);
} else {
background(220);
}

fill(20);
noStroke();
textAlign(CENTER, CENTER);

textSize(38);
text("You Beat All 3 Levels!", CanvasWidth / 2, CanvasHeight / 2 - 35);

textSize(20);
text("Total Hits: " + deaths, CanvasWidth / 2, CanvasHeight / 2 + 10);

textSize(18);
text("Press R to Play Again", CanvasWidth / 2, CanvasHeight / 2 + 55);
}

// Instructions and functions for starting the game and restarting after winning or dying.

function keyPressed() {
if (gameState === "start" && key === " ") {
startGame();
} else if (key === "r" || key === "R") {
startGame();
}
}

// Function that allows the player to start the game

function player() {
fill(0, 255, 0);
noStroke();
rect(PlayerX, PlayerY, playerWidth, playerHeight);
}

// Draws the player as a green rectangle.

function drawFinishLine() {
fill(50, 150, 255);
stroke(20);
strokeWeight(2);
rect(finishX, finishY, finishWidth, finishHeight);

fill(255);
noStroke();
textAlign(CENTER, CENTER);
textSize(14);
text("FINISH", finishX + finishWidth / 2, finishY + finishHeight / 2);
}

// Draws the finish line as a blue rectangle with the text "FINISH" in the center.

function updateObstacles() {
for (let obs of obstacles) {
obs.x += obs.speedX;
if (obs.x <= 0 || obs.x + obs.w >= CanvasWidth) {
obs.speedX *= -1;
}
}
}

// Updates the position of obstacles based on their speed and reverses their direction when they hit the canvas edges.

function drawObstacles() {
fill(220, 40, 40);
noStroke();
for (let obs of obstacles) {
rect(obs.x, obs.y, obs.w, obs.h);
}
}

// Draws the obstacles as red rectangles.

function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

function checkObstacleCollisions() {
for (let obs of obstacles) {
if (
rectsOverlap(
PlayerX,
PlayerY,
playerWidth,
playerHeight,
obs.x,
obs.y,
obs.w,
obs.h
)
) {
deaths++;
resetPlayerPosition();
break;
}
}
}

// Checks for collisions between the player and obstacles. If a collision happens, the death count increases and the player is reset to the starting position.

function handleMovement() {
if (keyIsDown(LEFT_ARROW)) {
PlayerX -= playerSpeed;
}
if (keyIsDown(RIGHT_ARROW)) {
PlayerX += playerSpeed;
}
if (keyIsDown(UP_ARROW)) {
PlayerY -= playerSpeed;
}
if (keyIsDown(DOWN_ARROW)) {
PlayerY += playerSpeed;
}

PlayerX = constrain(PlayerX, 0, CanvasWidth - playerWidth);
PlayerY = constrain(PlayerY, 0, CanvasHeight - playerHeight);
}

// Handles player movement based on arrow key input and constrains the player within the canvas boundaries.

function checkFinish() {
let touchesFinish = rectsOverlap(
PlayerX,
PlayerY,
playerWidth,
playerHeight,
finishX,
finishY,
finishWidth,
finishHeight
);

if (touchesFinish) {
if (currentLevel < maxLevels) {
currentLevel++;
setupLevelObstacles(currentLevel);
resetPlayerPosition();
playLevelMusic(currentLevel);
} else {
stopAllLevelMusic();
gameState = "won";
}
}
}

// Checks if the player has reached the finish line. If so, it either progresses to the next level or ends the game if all levels are completed.

