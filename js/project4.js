function setup() { 
  createCanvas(400, 600).parent("p5-container"); 
  noStroke(); 
} 
function draw() { 
  background(255); 

  drawLegs(0, 0); 
  drawBody(0, 0); 
  drawHead(0, 0); 
} 
function drawLegs(x, y) { 
  // legs 
  fill(255, 235, 120); 
  rect(x + 175, y + 400, 20, 55); 
  rect(x + 220, y + 400, 20, 55); 
  // shoes 
  fill(255, 75, 30); 
  rect(x + 155, y + 450, 45, 25); 
  rect(x + 215, y + 450, 45, 25); 
  rect(x + 155, y + 465, 55, 15); 
  rect(x + 215, y + 465, 55, 15); 
} 
function drawBody(x, y) { 
  // dress 

  fill(255, 220, 120); 
  triangle(x + 200, y + 210, x + 145, y + 405, x + 260, y + 405); 
  // arms 
  fill(90, 175, 75); 
  rect(x + 150, y + 260, 18, 75); 
  rect(x + 235, y + 260, 18, 75); 
  // hands 
  fill(90, 115, 210); 
  rect(x + 145, y + 325, 40, 18); 
  rect(x + 225, y + 325, 40, 18); 
} 
function drawHead(x, y) { 
  // face 
  fill(255, 235, 125); 
  ellipse(x + 200, y + 180, 155, 85); 
  // hat 
  fill(95, 175, 75); 
  arc(x + 200, y + 180, 155, 120, PI, TWO_PI); 

  // top of hat 
  fill(0, 175, 65); 
  ellipse(x + 200, y + 115, 18, 25); 
  // eyes 
  fill(0); 
  ellipse(x + 190, y + 190, 5, 9); 
  ellipse(x + 215, y + 190, 5, 9); 
  // mouth 
  fill(255, 90, 40); 
  triangle(x + 198, y + 205, x + 210, y + 205, x + 204, y + 215); 
}
