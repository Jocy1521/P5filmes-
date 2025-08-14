function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}
let midia = [
  {
    titulo: "Coração de Fogo",
    tipo: "filme",
    link: "https://www.youtube.com/watch?v=njRRCb_kyDI"
  },
  {
    titulo: "Silverstar ",
    tipo: "Filme",
    link: "https://www.youtube.com/watch?v=nWRr6PPwJ9o"
  },
  {
    titulo: "A Menina e o Leão ",
    tipo: "filme",
    link: "https://www.youtube.com/watch?v=3vGXCPGJKC4"
  },
  {
    titulo: "Interestelar",
    tipo: "Filme",
    link: "https://www.youtube.com/watch?v=4rT9p1P2mJQ"
  },
  {
    titulo: "La Casa de Papel",
    tipo: "Série",
    link: "https://www.youtube.com/watch?v=VcZxzpmJP1Y"
  }
];

function setup() {
  createCanvas(600, 400);
  background(30);
  textSize(18);
  fill(255);
  textAlign(LEFT, TOP);
  text("🎬 Lista de Filmes", 20, 20);

  for (let i = 0; i < midia.length; i++) {
    let y = 60 + i * 50;
    text(`${midia[i].titulo} [${midia[i].tipo}]`, 20, y);
    fill(100, 200, 255);
    text("👉 Acessar", 350, y);
    midia[i].x = 350;
    midia[i].y = y;
    midia[i].w = textWidth("👉 Acessar");
    midia[i].h = 20;
    fill(255);
  }
}

function mousePressed() {
  for (let i = 0; i < midia.length; i++) {
    let m = midia[i];
    if (
      mouseX > m.x &&
      mouseX < m.x + m.w &&
      mouseY > m.y &&
      mouseY < m.y + m.h
    ) {
      window.open(m.link, "_blank");
    }
  }
}
