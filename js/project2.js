let face;
let eye;
let distance;
let mouth;
function setup() { 
  createCanvas(400, 400).parent("p5-container"); 
  newFace(); 
} 
function draw() { 
  background(255); 
  // face 
  fill(255, 230, 40); 

  ellipse(mouseX, mouseY, face, face); 
  // hair 
  fill(130, 145, 235); 
  arc(mouseX, mouseY, face, face, PI, TWO_PI); 
  // eyes 
  fill(255); 
  ellipse(mouseX - distance, mouseY, eye, eye * 1.5); 
  ellipse(mouseX + distance, mouseY, eye, eye * 1.5); 
  // pupils 
  fill(0); 
  ellipse(mouseX - distance, mouseY, eye / 2, eye); 
  ellipse(mouseX + distance, mouseY, eye / 2, eye); 
  // mouth 
  line(mouseX - mouth, mouseY + 60, 
       mouseX + mouth, mouseY + 60); 
} 
function newFace() { 

  face = random(180, 280); 
  eye = random(20, 40); 
  distance = random(25, 55); 
  mouth = random(10, 30); 
} 
function mousePressed() { 
  newFace(); 
}
