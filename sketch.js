let angka1, angka2;
let jawabanBenar;
let opsi = [0, 0, 0];
let skor = 0;
let salah = 0;
let operasi = "+";
let gameOver = false;

function setup() {
  createCanvas(800, 500);
  textAlign(CENTER, CENTER);
  textSize(32);
  buatSoalBaru();
}

function draw() {
  background(31, 52, 57);

  push();
  resetMatrix();
  rectMode(CORNER);
  noFill();
  stroke(164, 106, 69);
  strokeWeight(15);
  rect(0, 0, width, height);
  pop();


  if (gameOver) {
    tampilGameOver();
    return;
  }

  // Judul Game
  fill(240);
  textSize(28);
  text("Game Matematika Tingkat Bertahap", width / 2, 40);

  // Info Operasi
  textSize(20);
  text(`Operasi: ${operasi}`, width / 2, 80);

  // Soal
  textSize(40);

  if (operasi === "²") {
    text(`${angka1}² = ?`, width / 2, 140);
  } else if (operasi === "√") {
    text(`√${angka1} = ?`, width / 2, 140);
  } else {
    text(`${angka1} ${operasi} ${angka2} = ?`, width / 2, 140);
  }

  // Tiga pilihan jawaban
  gambarTombol(0, 200, opsi[0]);
  gambarTombol(1, 270, opsi[1]);
  gambarTombol(2, 340, opsi[2]);

  // Skor & Kesalahan
  textSize(24);
  text(`Skor: ${skor}`, 80, 30);
  text(`Salah: ${salah}/3`, width - 80, 30);
}

function gambarTombol(index, y, nilai) {
  rectMode(CENTER);
  fill(175);
  stroke(50);
  strokeWeight(2);
  rect(width / 2, y, 250, 60, 12);

  fill(255);
  textSize(32);
  text(String(nilai), width / 2, y);
}

function buatSoalBaru() {
  // Tentukan operasi berdasarkan skor
  if (skor < 5) {
    operasi = "+";
  } else if (skor < 20) {
    operasi = random() < 0.5 ? "+" : "-";
  } else {
    // Tambah: perkalian, pembagian, pangkat, akar
    let pilih = floor(random(6));
    if (pilih === 0) operasi = "+";
    if (pilih === 1) operasi = "-";
    if (pilih === 2) operasi = "×";
    if (pilih === 3) operasi = ":";
    if (pilih === 4) operasi = "²";  
    if (pilih === 5) operasi = "√"; 
  }

  // Generate angka
  angka1 = floor(random(1, 20));
  angka2 = floor(random(1, 20));

  // Hitung jawaban benar
  switch (operasi) {
    case "+":
      jawabanBenar = angka1 + angka2;
      break;

    case "-":
      jawabanBenar = angka1 - angka2;
      break;

    case "×":
      jawabanBenar = angka1 * angka2;
      break;

    case ":":
      angka1 = angka2 * floor(random(1, 10));
      jawabanBenar = angka1 / angka2;
      break;

    case "²":
      angka2 = null;
      jawabanBenar = angka1 * angka1;
      break;

    case "√":
      let n = floor(random(2, 10));
      angka1 = n * n;
      jawabanBenar = n;
      break;
  }

  // Posisi jawaban benar
  let posisiBenar = floor(random(3));
  opsi[posisiBenar] = jawabanBenar;

  // Opsi salah
  for (let i = 0; i < 3; i++) {
    if (i !== posisiBenar) {
      opsi[i] = jawabanBenar + floor(random(-10, 10));
      if (opsi[i] === jawabanBenar) opsi[i] += 3;
    }
  }
}

function mousePressed() {
  if (gameOver) {
    // Klik restart
    if (mouseY > 280 && mouseY < 350) {
      skor = 0;
      salah = 0;
      gameOver = false;
      buatSoalBaru();
    }
    return;
  }

  if (klikTombol(200)) cekJawaban(0);
  else if (klikTombol(270)) cekJawaban(1);
  else if (klikTombol(340)) cekJawaban(2);
}

function klikTombol(y) {
  return (
    mouseY > y - 30 &&
    mouseY < y + 30 &&
    mouseX > width / 2 - 125 &&
    mouseX < width / 2 + 125
  );
}

function cekJawaban(index) {
  if (opsi[index] === jawabanBenar) {
    skor++;
  } else {
    salah++;
    if (salah >= 3) {
      gameOver = true;
      return;
    }
  }

  buatSoalBaru();
}

// Tampilan Game Over
function tampilGameOver() {
  push();
  resetMatrix();          
  rectMode(CORNER);       
  noStroke();
  fill(0, 0, 0, 100);     
  rect(0, 0, width, height); 
  pop();

  fill(240);
  textSize(50);
  text("GAME OVER", width / 2, 150);

  textSize(30);
  text(`Skor Akhir: ${skor}`, width / 2, 220);

  // Tombol restart
  fill(240);
  stroke(0);
  rect(width / 2, 300, 200, 60, 15);
  fill(0);
  text("Restart", width / 2, 300);
}