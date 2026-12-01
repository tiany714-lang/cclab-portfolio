function setup() { 
 
createCanvas(400, 400).parent("p5-container"); 
 
background(180,220,220); 
} 
function draw() { 
 
//sum 
 
fill(225,220,80); 
 
circle(80,70,50); 
 
push(); 
 
translate(80,70); 
 
fill(225,180,50); 
 
triangle(-15,-35,0,-55,15,-35); 
 
triangle(25,-20,50,-25,30,-5); 
 
triangle(25,15,50,25,25,30); 
 
triangle(-10,30,0,50,10,30); 
 
triangle(-30,15,-50,25,-30,30); 
 
triangle(-30,-20,-50,-20,-25,-5); 
 
pop(); 
   //sea 
 
fill(100,190,210); 
 
rect(0,260,480,140); 
 
//waves 

 
blendMode(MULTIPLY); 
 
fill(255); 
 
rect(30,290,90,15); 
 
rect(160,320,110,15); 
 
rect(300,280,80,15); 
   circle(130,350,20); 
 
circle(280,370,20); 
 
blendMode(BLEND); 
 
//beach 
 
fill(225,220,80) 
 
rect(0,220,480,40); 
 
//coconut tree 
 
fill(130,90,50); 
 
 
 
push(); 
 
translate(250,300); 
 
rotate(0.05); 
 
triangle(-12,-60,12,-60,-10,-150); 
 
pop(); 
 
//leaf 
 
push(); 
   translate(250,150); 
 
rotate(-0.6); 
 
fill(60,150,80); 
 
triangle(0,0,-100,20,-70,0); 
 
pop(); 
 
push(); 

 
translate(250,150); 
 
rotate(0.5); 
 
fill(60,150,80); 
 
triangle(0,0,-80,15,-60,0); 
 
pop(); 
 
push(); 
 
translate(250,150); 
 
rotate(1); 
 
fill(60,150,80); 
 
triangle(0,0,-90,15,-75,0); 
 
pop(); 
 
push(); 
 
translate(250,150); 
 
rotate(3); 
 
fill(60,150,80); 
 
triangle(0,0,-80,20,-70,0); 
   pop(); 
 
push(); 
   translate(250, 150); 
   rotate(2.1); 
   fill(60, 150, 80); 
   triangle(0, 0, -100, 20, -70, 0); 
   pop(); 
   //coconut 

 
fill(100, 70, 40); 
   circle(242, 160, 15); 
   circle(258, 160, 15); 
 
 
}
