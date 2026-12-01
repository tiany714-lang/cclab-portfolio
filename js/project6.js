let data = [ 
  [40, 35, 124, 125, 5, 3, 10, 2], 
  [67, 34, 114, 87, 1, 3, 11, 5], 
  [47, 7, 142, 94, 9, 4, 3, 4], 
  [88, 6, 204, 30, 18, 13, 4, 3], 
  [42, 19, 251, 9, 16, 1, 2, 1], 
  [64, 7, 66, 19, 14, 1, 1, 8], 
  [94, 46, 131, 75, 9, 2, 5, 2] 
]; 
let colors = [ 
  "#F28C8C", 
  "#F2B880", 
  "#F4D77B", 
  "#A9D6A0", 
  "#83CFC8", 
  "#89B8E5", 
  "#B3A0DB", 
  "#DCA4C8" 
]; 

let day = 0; 
function setup() { 
  createCanvas(600, 600).parent("p5-container"); 
  noStroke(); 
} 
function draw() { 
  day = floor(frameCount / 120) % 7; 
  background(255); 
  drawBlocks(0, 0, 600, 600, 0, 8, true); 
} 
function drawBlocks(x, y, w, h, start, end, vertical) { 
  if (end - start == 1) { 
    fill(colors[start]); 
    rect(x, y, w, h); 
    return; 
  } 
  let middle = (start + end) / 2; 
  let first = 0; 
  let total = 0; 
  for (let i = start; i < end; i++) { 
    total += data[day][i]; 
    if (i < middle) { 
      first += data[day][i]; 
    } 
  } 
  let size = first / total; 
  if (vertical) { 
    drawBlocks(x, y, w * size, h, start, middle, false); 

    drawBlocks(x + w * size, y, w * (1 - size), h, middle, end, false); 
  } else { 
    drawBlocks(x, y, w, h * size, start, middle, true); 
    drawBlocks(x, y + h * size, w, h * (1 - size), middle, end, true); 
  } 
}
