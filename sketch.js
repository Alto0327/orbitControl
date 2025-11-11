function setup() {
  createCanvas(windowWidth,windowHeight, WEBGL)
  angleMode(DEGREES);
  normalMaterial();
  noStroke();


}

function draw() {
  background('red');
  orbitControl()
  
  for (let zAngle = 0; zAngle < 360; zAngle += 30) {
    for(let xAngle = 0; xAngle < 180; xAngle += 20){
      // for(let YAngle = 0; YAngle < 180; YAngle += 20){

        push();
        rotateX(xAngle)
        rotateZ(zAngle)
        // rotateY(YAngle)
        translate(0, 400, 0); 
        ellipsoid(30, 40); 
        pop();
      }
    // } 
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
