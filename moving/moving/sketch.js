let PlayerX = 200;
let PlayerY = 360;
let playerHeight = 40;
let playerWidth = 40;
let playerSpeed = 20;

let CanvasWidth;
let CanvasHeight;



function setup(){
  CanvasWidth = windowWidth;
  CanvasHeight = windowHeight;
createCanvas(CanvasWidth, CanvasHeight);
PlayerX = CanvasWidth / 2;
PlayerY = CanvasHeight - playerHeight - 10;

}

function draw() {
  background(220);
  player();
}

function player () {
fill(0, 255, 0);
noStroke();
rect(PlayerX, PlayerY, playerWidth, playerHeight);

}

function keyIsPressed() {
  if (keyCode === LEFT_ARROW) {
    if (PlayerX>0)
      PlayerX -= playerSpeed;
  }
       else if (keyCode === RIGHT_ARROW) {
     if (PlayerX < CanvasWidth - playerWidth)
      PlayerX += playerSpeed;
  } else if (keyCode === UP_ARROW) {
    if (PlayerY > 0)
      PlayerY -= playerSpeed;
  } else if (keyCode === DOWN_ARROW) {
    if (PlayerY < CanvasHeight - playerHeight)
      PlayerY += playerSpeed;
  }
}