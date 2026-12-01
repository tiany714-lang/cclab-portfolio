function setup() {
  const canvas = createCanvas(600, 600);
  canvas.parent('p5-container');
}

function draw() {
  background(240);
  let time = millis() % 20000;
  if (time < 5000) {
    fill(255, 220, 150);
    ellipse(300, 380, 240, 80);
    stroke(80);
    line(300, 250, 330, 360);
    fill(80);
    textSize(30);
    text("MIXING", 240, 150);
  } else if (time < 7500) {
    fill(100);
    rect(170, 220, 260, 220);
    fill(255, 230, 150);
    rect(220, 320, 160, 80);
    ellipse(300, 320, 160, 50);
    fill(80);
    textSize(30);
    text("BAKING", 240, 150);
  } else if (time < 10000) {
    fill(100);
    rect(170, 220, 260, 220);
    fill(255, 200, 80);
    rect(220, 320, 160, 80);
    ellipse(300, 320, 160, 50);
    fill(80);
    textSize(30);
    text("BAKING", 240, 150);
  } else if (time < 15000) {
    fill(100);
    rect(170, 220, 260, 220);
    fill(220, 160, 60);
    rect(220, 320, 160, 80);
    ellipse(300, 320, 160, 50);
    fill(80);
    textSize(30);
    text("BAKING", 240, 150);
  } else {
    fill(200, 140, 60);
    rect(190, 330, 220, 100);
    ellipse(300, 330, 220, 70);
    fill(255);
    ellipse(300, 315, 200, 50);
    fill(200, 50, 50);
    ellipse(300, 280, 35, 35);
    fill(80);
    textSize(30);
    text("FINISHED!", 220, 150);
  }
}
