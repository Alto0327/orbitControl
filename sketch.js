function setup() {
  createCanvas(windowWidth,windowHeight, WEBGL)
}

function draw() {
  background(200);
  orbitControl()

  normalMaterial();
  box(300,500,200)
}
