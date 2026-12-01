let scene = 1; 
let pieces = [], dragging = -1, offsetX = 0, offsetY = 0; 
let player, walls = [], mice = [], roadMice = []; 
let mistakes = 0, cell = 42, boxX = 216, boxY = 112; 
let route = [], drawingRoute = false, drivingStarted = false, 
routeIndex = 0; 
let lastHazard = 0, finishTime = 0, message = "", truckPosition = null; 
const cream = '#FFF3DC', navy = '#263B59', gameBlue = '#3688C8'; 
const coral = '#F07C69', yellow = '#F4C65A', teal = '#58B6A5'; 
const roadPoints = [[45,310],[180,310],[180,210],[420,210],
[420,110],[535,110]]; 
class Player { 
  constructor(x,y) { this.x=x; this.y=y; this.size=22; this.speed=3; } 

  move() { 
    let nx=this.x, ny=this.y; 
    if(keyIsDown(LEFT_ARROW)) nx-=this.speed; 
    if(keyIsDown(RIGHT_ARROW)) nx+=this.speed; 
    if(keyIsDown(UP_ARROW)) ny-=this.speed; 
    if(keyIsDown(DOWN_ARROW)) ny+=this.speed; 
    nx=constrain(nx,0,width-this.size); 
    ny=constrain(ny,76,height-this.size); 
    if(!hitWall(nx,ny,this.size)) {this.x=nx; this.y=ny;} 
  } 
  show() { 
    push(); translate(this.x,this.y); noStroke(); 
    fill(navy); ellipse(11,6,17,17); 
    fill(coral); rect(3,12,16,12,4); 
    fill(cream); ellipse(11,7,10,10); 
    fill(navy); ellipse(8,6,2,2); ellipse(14,6,2,2); 
    fill(yellow); rect(5,16,12,7,2); 
    pop(); 
  } 
} 
class Mouse { 
  constructor(x,y) { 
    this.x=x;this.y=y; 
    this.dx=random(-1.3,1.3); 
    this.dy=random(-1.3,1.3); 
  } 
  move() { 
    if(random(100)<2) { 
      this.dx=random(-1.3,1.3); 
      this.dy=random(-1.3,1.3); 
    } 
    let nx=this.x+this.dx,ny=this.y+this.dy; 
    if(nx<12||nx>588||hitWall(nx-10,this.y-10,20)) this.dx*=-1; 
    if(ny<88||ny>388||hitWall(this.x-10,ny-10,20)) this.dy*=-1; 
    this.x=constrain(this.x+this.dx,12,588); 

    this.y=constrain(this.y+this.dy,88,388); 
  } 
  show() { 
    push(); translate(this.x,this.y); noStroke(); 
    stroke(coral); strokeWeight(2); noFill(); 
    arc(11,5,22,16,PI,TWO_PI); 
    noStroke(); fill(navy); ellipse(0,0,20,15); 
    fill(coral); ellipse(-7,-7,8,8); ellipse(6,-7,8,8); 
    fill(cream); ellipse(-5,-1,3,3); ellipse(4,-1,3,3); 
    pop(); 
  } 
} 
function setup() { 
  createCanvas(600,400).parent("p5-container"); 
  textFont('Arial'); 
  resetGame(); 
} 
function resetGame() { 
  scene=1; dragging=-1; mistakes=0; message=''; 
  player=new Player(35,340); 
  pieces=[ 
    {x:45,y:270,homeX:45,homeY:270,cells:[[0,0],[1,0],[0,1],
[0,2]],color:coral,placed:false}, 
    {x:265,y:270,homeX:265,homeY:270,cells:[[0,0],[1,0],[1,1],
[1,2]],color:teal,placed:false}, 
    {x:450,y:280,homeX:450,homeY:280,cells:[[0,0],[1,0],[0,1],
[1,1]],color:yellow,placed:false} 
  ]; 
  walls=[ 
    {x:125,y:80,w:35,h:220}, 
    {x:235,y:175,w:35,h:225}, 
    {x:345,y:80,w:35,h:210}, 
    {x:445,y:195,w:35,h:205}, 
    {x:515,y:100,w:35,h:65} 

  ]; 
  mice=[ 
    new Mouse(75,130), 
    new Mouse(300,310), 
    new Mouse(405,130) 
  ]; 
  route=[]; 
  drawingRoute=false; 
  drivingStarted=false; 
  routeIndex=0; 
  roadMice=[]; 
} 
function draw() { 
  background(cream); 
  switch(scene) { 
    case 1: packing(); break; 
    case 2: loading(); break; 
    case 3: driving(); break; 
    case 4: ending(); break; 
  } 
} 
function heading(title,instruction) { 
  noStroke();fill(navy);rect(0,0,600,70); 
  fill(cream);textAlign(LEFT);textSize(21);textStyle(BOLD); 
  text(title,20,29); 
  textStyle(NORMAL);textSize(12); 
  text(instruction,20,52); 
} 
function button(x,y,w,h,label) { 
  noStroke();fill(gameBlue);rect(x,y,w,h,9); 
  fill(255);textAlign(CENTER,CENTER); 
  textStyle(BOLD);textSize(16); 
  text(label,x+w/2,y+h/2); 

  textStyle(NORMAL); 
} 
function drawPiece(p) { 
  for(let c of p.cells) { 
    let x=p.x+c[0]*cell,y=p.y+c[1]*cell; 
    stroke(cream);strokeWeight(3); 
    fill(p.color);rect(x,y,cell,cell,5); 
    noStroke();stroke(navy);strokeWeight(1.5); 
    line(x+10,y+cell/2,x+cell-10,y+cell/2); 
    noStroke();fill(255,120); 
    rect(x+5,y+5,10,5,2); 
  } 
  noStroke(); 
} 
// LEVEL 1 
function packing() { 
  heading('LEVEL 1  /  PACKING', 
    'Drag all three packages into the box. They must fit without overlapping.'); 
  noStroke();fill(navy); 
  rect(boxX-9,boxY-9,4*cell+18,3*cell+18,8); 
  fill('#F7E6C7');rect(boxX,boxY,4*cell,3*cell); 
  stroke('#D2B992');strokeWeight(1); 
  for(let i=0;i<=4;i++) 
    line(boxX+i*cell,boxY,boxX+i*cell,boxY+3*cell); 
  for(let j=0;j<=3;j++) 
    line(boxX,boxY+j*cell,boxX+4*cell,boxY+j*cell); 
  noStroke(); 
  for(let p of pieces)drawPiece(p); 
  let count=pieces.filter(p=>p.placed).length; 
  fill(navy);textAlign(CENTER);textSize(15); 
  text('PACKED  '+count+' / 3',300,91); 
  if(count===3) button(443,171,125,49,'NEXT'); 
  fill(navy);textSize(12); 

  text('Tip: fill the box completely!',300,393); 
} 
function hitWall(x,y,size) { 
  for(let w of walls) 
    if(x<w.x+w.w && x+size>w.x && 
       y<w.y+w.h && y+size>w.y)return true; 
  return false; 
} 
// LEVEL 2 
function loading() { 
  heading('LEVEL 2  /  LOADING', 
    'Use arrow keys to carry your package to the truck. Avoid  mice!'); 
  noStroke();fill('#F5E5C8');rect(0,70,600,330); 
  stroke('#E9D6B5');strokeWeight(1); 
  for(let x=0;x<600;x+=30)line(x,70,x,400); 
  for(let y=70;y<400;y+=30)line(0,y,600,y); 
  noStroke(); 
  for(let w of walls) { 
    fill(navy);rect(w.x+4,w.y+5,w.w,w.h,4); 
    fill(yellow);rect(w.x,w.y,w.w,w.h,4); 
    fill('#FFE4A1');rect(w.x+5,w.y+6,w.w-10,7,2); 
  } 
  fill(teal);rect(530,290,60,80,8); 
  fill(navy);rect(537,305,46,35,5); 
  fill(cream);textAlign(CENTER);textSize(11); 
  text('TRUCK',560,328); 
  player.move(); 
  for(let m of mice) { 
    m.move();m.show(); 
    if(dist(player.x+11,player.y+11,m.x,m.y)<23) { 

      player.x=35;player.y=340; 
      mistakes++; 
      break; 
    } 
  } 
  player.show(); 
  noStroke();fill(yellow); 
  rect(player.x+5,player.y-7,13,10,2); 
  fill(navy);textAlign(RIGHT);textSize(13); 
  text('Mistakes: '+mistakes,580,28); 
  if(player.x+player.size>530 && 
     player.y+player.size>290 && 
     player.y<370) { 
    scene=3; 
    route=[]; 
    roadMice=[]; 
    drivingStarted=false; 
    routeIndex=0; 
  } 
} 
function distanceToLine(px,py,x1,y1,x2,y2) { 
  let dx=x2-x1,dy=y2-y1,len=dx*dx+dy*dy; 
  if(len===0)return dist(px,py,x1,y1); 
  let t=constrain(((px-x1)*dx+(py-y1)*dy)/len,0,1); 
  return dist(px,py,x1+t*dx,y1+t*dy); 
} 
function distanceToRoad(x,y) { 
  let nearest=999; 
  for(let i=0;i<roadPoints.length-1;i++) { 
    let a=roadPoints[i],b=roadPoints[i+1]; 
    nearest=min(nearest, 
      distanceToLine(x,y,a[0],a[1],b[0],b[1])); 

  } 
  return nearest; 
} 
function truck(x,y) { 
  push();translate(x,y);noStroke(); 
  fill(navy);rect(-12,-8,24,16,4); 
  fill(coral);rect(-9,-10,14,20,3); 
  fill(gameBlue);rect(5,-7,10,14,3); 
  fill(cream);rect(8,-4,5,8,2); 
  fill(navy); 
  rect(-7,-12,5,4);rect(-7,8,5,4); 
  rect(7,-12,5,4);rect(7,8,5,4); 
  pop(); 
} 
// LEVEL 3 
function driving() { 
  heading('LEVEL 3  /  DELIVERY', 
    'Draw a route from START to FINISH, then click DRIVE. Stay  on the road!'); 
  noStroke();fill('#D9EAD9');rect(0,70,600,330); 
  for(let x=25;x<600;x+=85) 
    for(let y=95;y<400;y+=75) { 
      fill('#B8D8B7');ellipse(x,y,16,16); 
    } 
  noFill();stroke(navy);strokeWeight(73); 
  strokeJoin(ROUND);strokeCap(ROUND); 
  beginShape(); 
  for(let p of roadPoints)vertex(p[0],p[1]); 
  endShape(); 
  stroke('#777F8B');strokeWeight(65); 
  beginShape(); 

  for(let p of roadPoints)vertex(p[0],p[1]); 
  endShape(); 
  stroke(cream);strokeWeight(2); 
  beginShape(); 
  for(let p of roadPoints)vertex(p[0],p[1]); 
  endShape(); 
  noStroke();fill(teal);ellipse(45,310,35,35); 
  fill(yellow);ellipse(535,110,37,37); 
  fill(navy);textAlign(CENTER);textSize(11); 
  text('START',45,342); 
  text('FINISH',535,81); 
  if(route.length>1) { 
    noFill();stroke(coral);strokeWeight(5); 
    strokeCap(ROUND);strokeJoin(ROUND); 
    beginShape(); 
    for(let p of route)vertex(p.x,p.y); 
    endShape(); 
    noStroke(); 
  } 
  if(!drivingStarted) { 
    truck(45,310); 
    button(451,342,125,42,'DRIVE'); 
    if(route.length<2) { 
      fill(navy);textAlign(LEFT);textSize(12); 
      text('Start drawing near the green circle.',18,388); 
    } 
  } else { 
    if(routeIndex<route.length-1) { 
      let a=route[routeIndex],b=route[routeIndex+1]; 
      if(!truckPosition) 
        truckPosition={x:a.x,y:a.y}; 

      let d=dist(truckPosition.x,truckPosition.y,b.x,b.y); 
      if(d<2.5)routeIndex++; 
      else { 
        truckPosition.x+=(b.x-truckPosition.x)/d*2.5; 
        truckPosition.y+=(b.y-truckPosition.y)/d*2.5; 
      } 
    } 
    let pos=truckPosition||{x:45,y:310}; 
    let off=distanceToRoad(pos.x,pos.y)>35; 
    if(off && millis()-lastHazard>850 && 
       roadMice.length<7) { 
      roadMice.push(new Mouse( 
        constrain(pos.x+random(-30,30),12,588), 
        constrain(pos.y+random(-30,30),88,388) 
      )); 
      lastHazard=millis(); 
    } 
    for(let m of roadMice) { 
      m.move();m.show(); 
      if(dist(pos.x,pos.y,m.x,m.y)<20) { 
        mistakes++; 
        drivingStarted=false; 
        route=[]; 
        routeIndex=0; 
        roadMice=[]; 
        truckPosition=null; 
        break; 
      } 
    } 
    if(drivingStarted) { 
      truck(pos.x,pos.y); 
      if(off) { 

        fill(coral);textAlign(CENTER);textSize(17); 
        text('OFF THE ROAD!',300,95); 
      } 
      if(routeIndex>=route.length-1) { 
        if(dist(pos.x,pos.y,535,110)<32) { 
          scene=4; 
          finishTime=millis(); 
        } else { 
          mistakes++; 
          drivingStarted=false; 
          route=[]; 
          routeIndex=0; 
          roadMice=[]; 
          truckPosition=null; 
        } 
      } 
    } 
  } 
  fill(navy);textAlign(LEFT);textSize(12); 
  text('Mistakes: '+mistakes,18,90); 
} 
// ENDING 
function ending() { 
  background(cream);noStroke(); 
  fill(yellow);ellipse(300,145,170,170); 
  fill(teal);rect(210,180,180,10,5); 
  truck(300,150); 
  fill(navy);textAlign(CENTER); 
  textStyle(BOLD);textSize(29); 
  text('DELIVERY COMPLETE!',300,80); 
  textStyle(NORMAL); 
  textSize(17); 
  text('You finished all three levels!',300,231); 

  text('Total mistakes: '+mistakes,300,257); 
  button(210,285,180,60,'PLAY AGAIN'); 
} 
// MOUSE CONTROLS 
function mousePressed() { 
  if(scene===1) { 
    if(pieces.every(p=>p.placed) && 
       mouseX>443&&mouseX<568 && 
       mouseY>171&&mouseY<220) { 
      scene=2; 
      player=new Player(35,340); 
      return; 
    } 
    for(let i=pieces.length-1;i>=0;i--) { 
      let p=pieces[i]; 
      for(let c of p.cells) { 
        let x=p.x+c[0]*cell,y=p.y+c[1]*cell; 
        if(mouseX>=x&&mouseX<=x+cell && 
           mouseY>=y&&mouseY<=y+cell) { 
          dragging=i; 
          offsetX=mouseX-p.x; 
          offsetY=mouseY-p.y; 
          p.placed=false; 
          return; 
        } 
      } 
    } 
  } else if(scene===3 && !drivingStarted) { 
    if(mouseX>451&&mouseX<576 && 
       mouseY>342&&mouseY<384) { 
      if(route.length>1 && 
         dist(route[0].x,route[0].y,45,310)<30 && 
         dist(route[route.length-1].x, 
              route[route.length-1].y,535,110)<35) { 

        drivingStarted=true; 
        routeIndex=0; 
        roadMice=[]; 
        lastHazard=millis(); 
        truckPosition={x:route[0].x,y:route[0].y}; 
      } 
    } else if(dist(mouseX,mouseY,45,310)<30) { 
      route=[{x:45,y:310}]; 
      drawingRoute=true; 
    } 
  } else if(scene===4 && 
            mouseX>210&&mouseX<390 && 
            mouseY>285&&mouseY<345) { 
    truckPosition=null; 
    resetGame(); 
  } 
} 
function mouseDragged() { 
  if(scene===1&&dragging!==-1) { 
    let p=pieces[dragging]; 
    p.x=mouseX-offsetX; 
    p.y=mouseY-offsetY; 
  } else if(scene===3 && 
            drawingRoute&&!drivingStarted) { 
    if(mouseY>=75&&mouseX>=0 && 
       mouseX<=600&&mouseY<=400) { 
      let last=route[route.length-1]; 
      if(dist(mouseX,mouseY,last.x,last.y)>5) 
        route.push({x:mouseX,y:mouseY}); 
    } 
  } 
} 
function mouseReleased() { 
  if(scene===3) { 

    drawingRoute=false; 
    return; 
  } 
  if(scene!==1||dragging===-1)return; 
  let p=pieces[dragging]; 
  let col=round((p.x-boxX)/cell); 
  let row=round((p.y-boxY)/cell); 
  let valid=abs(p.x-(boxX+col*cell))<=cell/2 && 
            abs(p.y-(boxY+row*cell))<=cell/2; 
  for(let c of p.cells) { 
    let cx=col+c[0],cy=row+c[1]; 
    if(cx<0||cx>=4||cy<0||cy>=3) 
      valid=false; 
    for(let other of pieces) 
      if(other!==p&&other.placed) { 
        let oc=round((other.x-boxX)/cell); 
        let orow=round((other.y-boxY)/cell); 
        for(let square of other.cells) 
          if(cx===oc+square[0] && 
             cy===orow+square[1]) 
            valid=false; 
      } 
  } 
  if(valid) { 
    p.x=boxX+col*cell; 
    p.y=boxY+row*cell; 
    p.placed=true; 
  } else { 
    p.x=p.homeX; 
    p.y=p.homeY; 
    p.placed=false; 

  } 
  dragging=-1; 
} 
function keyPressed() { 
  
if([UP_ARROW,DOWN_ARROW,LEFT_ARROW,RIGHT_ARROW].includes(keyCode)) 
    return false; 
}
