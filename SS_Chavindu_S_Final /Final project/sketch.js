// Chavindu Samaraweera
// Traces of Presence
// A grid of smallellipses or dots that move away from the mouse,
// leave fading trails, and slowly return to their places.

let dots = [];          // array that holds every Dot object
let spacing = 20;       // distance between ellipses in the grid
let pushRadius = 80;    // how close the mouse must be to disturb an ellipse

// colors the ellipses cycle through when you click
let palette = [
  [90, 200, 180],   // blue-green (starting color)
  [170, 140, 230],  // soft violet
  [240, 150, 130],  // soft coral
  [235, 220, 140]   // pale yellow
];
let colorIndex = 0;

let bgColor = [12, 16, 24];  // dark background
let infoHeight = 40;         // space at the bottom for the instruction line

function setup() {
  createCanvas(1000, 1000);
  buildGrid();
  background(bgColor[0], bgColor[1], bgColor[2]);
}

function draw() {
  // A semi-transparent background lets old frames show through a little,
  // which creates the fading trails.
  noStroke();
  fill(bgColor[0], bgColor[1], bgColor[2], 35);
  rect(0, 0, width, height);

  let c = palette[colorIndex];

  for (let i = 0; i < dots.length; i++) {
    dots[i].update();
    dots[i].show(c);
  }

  drawInstructions();
}

// Fill most of the canvas with evenly spaced ellipses
function buildGrid() {
  dots = [];
  let margin = 30;
  for (let x = margin; x <= width - margin; x += spacing) {
    for (let y = margin; y <= height - infoHeight - margin; y += spacing) {
      dots.push(new Dot(x, y));
    }
  }
}

// Draw a solid bar at the bottom so the text stays sharp
// (otherwise the transparent background would blur it)
function drawInstructions() {
  noStroke();
  fill(bgColor[0], bgColor[1], bgColor[2]);
  rect(0, height - infoHeight, width, infoHeight);

  fill(200);
  textSize(13);
  textAlign(CENTER, CENTER);
  text("Move the mouse to disturb the grid  ·  Click to change color  ·  Press R to reset",
       width / 2, height - infoHeight / 2);
}

function mousePressed() {
  // move to the next color, and go back to the first one after the last
  colorIndex = colorIndex + 1;
  if (colorIndex >= palette.length) {
    colorIndex = 0;
  }
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    for (let i = 0; i < dots.length; i++) {
      dots[i].reset();
    }
    colorIndex = 0;
    // a fully opaque background clears all the trails at once
    background(bgColor[0], bgColor[1], bgColor[2]);
  }
}

// ---------------------------------------------------------------
// Dot class: one ellipse in the grid
// ---------------------------------------------------------------
class Dot {
  constructor(x, y) {
    this.homeX = x;   // starting position
    this.homeY = y;
    this.x = x;       // current position
    this.y = y;
    this.w = 8;       // width
    this.h = 4;       // height
  }

  update() {
    // 1. Move away from the mouse if it is close
    let d = dist(mouseX, mouseY, this.x, this.y);

    if (d < pushRadius && d > 0) {
      // direction from the mouse to this ellipse
      let dx = (this.x - mouseX) / d;
      let dy = (this.y - mouseY) / d;

      // the closer the mouse, the stronger the push
      let strength = (pushRadius - d) * 0.15;

      this.x = this.x + dx * strength;
      this.y = this.y + dy * strength;
    }

    // 2. Always drift slowly back toward the starting position.
    // lerp moves a small percentage (3%) of the remaining distance each frame,
    // so the ellipse slows down as it gets closer to home.
    this.x = lerp(this.x, this.homeX, 0.03);
    this.y = lerp(this.y, this.homeY, 0.03);
  }

  show(c) {
    noStroke();
    fill(c[0], c[1], c[2]);
    ellipse(this.x, this.y, this.w, this.h);
  }

  reset() {
    this.x = this.homeX;
    this.y = this.homeY;
  }
}