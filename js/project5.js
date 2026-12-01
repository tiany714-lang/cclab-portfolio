function setup() { 
  createCanvas(600, 600).parent("p5-container"); 
} 
function draw() { 
  background(255); 
  for (let x = 0; x < 600; x += 100) { 
    for (let y = 0; y < 600; y += 100) { 
      if ((x + y + frameCount * 10) % 200 < 100) { 
        fill(0); 
      } else { 
        fill(255); 
      } 
      rect(x, y, 100, 100); 
    } 
  } 
}
