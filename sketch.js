let surfaceX;
let frequencySlider, intensitySlider;
let photons = [];
let photonTimer = 0;
let workFunction = 3.0;
let gameplayHeight;
let latestPhoton = null;


function setup() {
  createCanvas(windowWidth, windowHeight);
  gameplayHeight = height * 0.75;
  surfaceX = width - 100;


  // Sliders (bottom-left)
  frequencySlider = createSlider(1, 7, 3, 0.1);
  frequencySlider.position(20, gameplayHeight + 50);
  frequencySlider.style('width', '200px');






  intensitySlider = createSlider(1, 20, 5, 1);
  intensitySlider.position(20, gameplayHeight + 100);
  intensitySlider.style('width', '200px');


  // Sliders side-by-side, aligned with graphY (gameplayHeight + 40)
const sliderY = gameplayHeight + 190; // same height as graph labels


frequencySlider.position(40, sliderY);
intensitySlider.position(280, sliderY);
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  gameplayHeight = height * 0.60;
  surfaceX = width - 100;
// Sliders side-by-side, aligned with graphY (gameplayHeight + 40)
const sliderY = gameplayHeight + 190; // same height as graph labels


frequencySlider.position(40, sliderY);
intensitySlider.position(280, sliderY);
}


function draw() {
  background(30);


  drawGameplayArea();
  drawPhotonGraph();
  drawSlidersLabels();
}


function drawGameplayArea() {
  // Metal surface
  fill(180);
  rect(surfaceX, 0, 40, gameplayHeight);


  // Photon emission
  photonTimer += deltaTime / 1000;
  if (photonTimer > 1 / intensitySlider.value()) {
    let newPhoton = new Photon(frequencySlider.value());
    photons.push(newPhoton);
    latestPhoton = newPhoton;
    photonTimer = 0;
  }


  // Update and draw photons
  for (let i = photons.length - 1; i >= 0; i--) {
    photons[i].update();
    photons[i].show();


    if (photons[i].x > surfaceX) {
      if (photons[i].energy >= workFunction) {
        photons[i].emitElectron();
      }
      photons.splice(i, 1);
    }
  }


  fill(255);
  textSize(16);
  text(`Work Function: ${workFunction.toFixed(2)} eV`, 20, 30);
}


class Photon {
  constructor(freq) {
    this.frequency = freq;
    this.energy = 0.5 * freq;
    this.x = 0;
    this.y = random(gameplayHeight);
    this.speed = 4;
    this.color = this.getColorFromFrequency(freq);
  }


  getColorFromFrequency(freq) {
    let r = map(freq, 1, 7, 255, 100);
    let b = map(freq, 1, 7, 100, 255);
    return color(r, 50, b);
  }


  update() {
    this.x += this.speed;
  }


  show() {
    fill(this.color);
    noStroke();
    ellipse(this.x, this.y, 10, 10);
  }


  emitElectron() {
    stroke(0, 255, 255);
    strokeWeight(2);
    line(this.x, this.y, this.x - 30, this.y - random(-20, 20));
  }
}
function drawSlidersLabels() {
  fill(255);
  textSize(20);
  text("Frequency", 40 + 100, gameplayHeight + 175);
  text(`${frequencySlider.value().toFixed(1)}`, 40 + 100, gameplayHeight + 230);


  text("Intensity", 300 + 100, gameplayHeight + 175);
  text(`${intensitySlider.value()}`, 280 + 100, gameplayHeight + 230);
}


function drawPhotonGraph() {
  const graphX = width - 410;
  const graphY = gameplayHeight + 55;
  const barWidth = 80;
  const spacing = 40;
  const maxHeight = 160;  // Increased from 100 to 160
  const maxEnergy = 5;


  let freq = frequencySlider.value();
  let intensity = intensitySlider.value();
  let photonE = latestPhoton ? latestPhoton.energy : 0;
  let KE = max(0, photonE - workFunction);


  textSize(18);
  textAlign(CENTER);
  fill(255);
  text("Energy Breakdown (eV)", graphX + 160, graphY - 25);


  // Axis line
  stroke(100);
  line(graphX - 10, graphY + maxHeight, graphX + 3 * (barWidth + spacing), graphY + maxHeight);


  noStroke();
  rectMode(CORNER);


  // Photon Energy
  let h1 = map(photonE, 0, maxEnergy, 0, maxHeight);
  drawSoftBar(graphX, graphY + maxHeight - h1, barWidth, h1, "Photon", photonE.toFixed(2), color(255, 204, 0));


  // Work Function
  let h2 = map(workFunction, 0, maxEnergy, 0, maxHeight);
  drawSoftBar(graphX + barWidth + spacing, graphY + maxHeight - h2, barWidth, h2, "Work", workFunction.toFixed(2), color(255, 100, 100));


  // Kinetic Energy
  let h3 = map(KE, 0, maxEnergy, 0, maxHeight);
  drawSoftBar(graphX + 2 * (barWidth + spacing), graphY + maxHeight - h3, barWidth, h3, "Kinetic", KE.toFixed(2), color(0, 255, 255));


  // Equation display
  fill(220);
  textSize(16);
  text(`E = φ + KE`, graphX + 160, graphY + maxHeight + 60);
  text(`${photonE.toFixed(2)} = ${workFunction.toFixed(2)} + ${KE.toFixed(2)}`, graphX + 160, graphY + maxHeight + 83);


  textAlign(LEFT);
}
function drawSoftBar(x, y, w, h, label, value, fillColor) {
  // Shadow
  fill(0, 0, 0, 100);
  rect(x + 3, y + 3, w, h, 6);


  // Main bar
  fill(fillColor);
  rect(x, y, w, h, 6);


  // Labels
  fill(255);
  noStroke();
  textSize(14);
  text(label, x + w / 2, y + h + 18);
  text(value + " eV", x + w / 2, y + h + 34);
}


