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
let levelReachedFinish = false; 

let obstacles = [];

function setup() { 

CanvasWidth = windowWidth; 
CanvasHeight = windowHeight; 
createCanvas(CanvasWidth, CanvasHeight); 
setupLevelObstacles();
resetPlayerPosition(); 

} 

function setupLevelObstacles() {


obstacles = [
{
  type: 'block',
 x: CanvasWidth / 6,
 y: (CanvasHeight *2) / 3,
 w: CanvasWidth /4,
 h: CanvasHeight / 8

},
{
  type: 'block',
  x: CanvasWidth / 3,
  y: CanvasHeight / 2,
  w: CanvasWidth / 4,
  h: CanvasHeight / 8
}
];
}



 

function resetPlayerPosition() { 
finishX = CanvasWidth / 2 - finishWidth / 2;
PlayerX = CanvasWidth / 2 - playerWidth / 2;
PlayerY = CanvasHeight - playerHeight - 10; 
levelReachedFinish = false; 

} 

 

function draw() { 

background(220); 
handleMovement(); 
drawFinishLine(); 
drawObstacles();
player(); 
checkObstaclesCollisions();
checkFinish(); 

} 

 

function player() { 

fill(0, 255, 0); 
noStroke(); 
rect(PlayerX, PlayerY, playerWidth, playerHeight); 

} 

 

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

function drawObstacles() {
  fill(220, 40, 40);
  noStroke();
  for (let obs of obstacles) {
    rect(obs.x, obs.y, obs.w, obs.h);
  }
}

function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

function checkObstaclesCollisions() {
  for (let obs of obstacles) {
    if (rectsOverlap(PlayerX, PlayerY, playerWidth, playerHeight, obs.x, obs.y, obs.w, obs.h)) {
      resetPlayerPosition();
      break;
    }
  }
}
 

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

 

function checkFinish() { 
let touchesFinish = rectsOverlap(PlayerX, PlayerY, playerWidth, playerHeight, finishX, finishY, finishWidth, finishHeight);

PlayerX < finishX + finishWidth && 
PlayerX + playerWidth > finishX && 
PlayerY < finishY + finishHeight && 
PlayerY + playerHeight > finishY; 

 

  if (touchesFinish && !levelReachedFinish) { 

  levelReachedFinish = true; 
  console.log("Reached finish!"); 

  } 

}


