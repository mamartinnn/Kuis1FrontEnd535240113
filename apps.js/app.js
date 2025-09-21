

// Kesehatan
function hitungPremiKesehatan() {
  const tanggal = document.getElementById("kesehatanTanggal").value;
  const smoke = parseInt(document.getElementById("kesehatanSmoke").value);
  const hipertensi = parseInt(document.getElementById("kesehatanHipertensi").value);
  const diabetes = parseInt(document.getElementById("kesehatanDiabetes").value);

  if (!tanggal) {
    document.getElementById("msg").textContent = "Semua field harus diisi!";
    return;
  }

  const birthYear = new Date(tanggal).getFullYear();
  const age = new Date().getFullYear() - birthYear;

  let P = 2000000;
  let m = 0;
  if (age <= 20) m = 0.1;
  else if (age <= 35) m = 0.2;
  else if (age <= 50) m = 0.25;
  else m = 0.4;

  let premi = P + (m * P) + (smoke * 0.5 * P) + (hipertensi * 0.4 * P) + (diabetes * 0.5 * P);
  document.getElementById("premiResult").innerHTML = "<b>Total Premi:</b> Rp" + premi.toLocaleString();
  localStorage.setItem("premi", premi);
  localStorage.setItem("produk", "Asuransi Kesehatan");
}

// Mobil
function hitungPremiMobil() {
  const tahun = parseInt(document.getElementById("mobilTahun").value);
  const harga = parseInt(document.getElementById("mobilHarga").value);
  if (!tahun || !harga) {
    document.getElementById("msg").textContent = "Semua field harus diisi!";
    return;
  }
  const umur = new Date().getFullYear() - tahun;

  let premi = 0;
  if (umur <= 3) premi = 0.025 * harga;
  else if (umur <= 5 && harga < 200000000) premi = 0.04 * harga;
  else if (umur <= 5 && harga >= 200000000) premi = 0.03 * harga;
  else premi = 0.05 * harga;

  document.getElementById("premiResult").innerHTML = "<b>Total Premi:</b> Rp" + premi.toLocaleString();
  localStorage.setItem("premi", premi);
  localStorage.setItem("produk", "Asuransi Mobil");
}

// Jiwa
function hitungPremiJiwa() {
  const tanggal = document.getElementById("jiwaTanggal").value;
  const pertanggungan = parseInt(document.getElementById("jiwaPertanggungan").value);
  if (!tanggal || !pertanggungan) {
    document.getElementById("msg").textContent = "Semua field harus diisi!";
    return;
  }

  const birthYear = new Date(tanggal).getFullYear();
  const age = new Date().getFullYear() - birthYear;

  let m = 0;
  if (age <= 30) m = 0.002;
  else if (age <= 50) m = 0.004;
  else m = 0.01;

  let premi = m * pertanggungan;
  document.getElementById("premiResult").innerHTML = "<b>Total Premi (per bulan):</b> Rp" + premi.toLocaleString();
  localStorage.setItem("premi", premi);
  localStorage.setItem("produk", "Asuransi Jiwa");
}

// cekout
  if (document.getElementById("checkoutPremi")) {
    const premi = localStorage.getItem("premi") || 0;
    document.getElementById("checkoutPremi").innerText = 
   
    "Rp" + parseInt(premi).toLocaleString();
  }
function selesaiCheckout() {
  const premi = localStorage.getItem("premi") || 0;
  const produk = localStorage.getItem("produk") || "Asuransi";
  let history = JSON.parse(localStorage.getItem("history") || "[]");
  history.push({
    produk: produk,
    jenis: produk.split(" ")[1],
    tanggal: new Date().toLocaleDateString(),
    harga: "Rp" + parseInt(premi).toLocaleString(),
    status: "Lunas"
  });
  localStorage.setItem("history", JSON.stringify(history));
  alert("Pembayaran berhasil!");
  window.location.href = "history.html";
}

// histori
window.onload = function () {
  if (document.getElementById("historyTable")) {
    let history = JSON.parse(localStorage.getItem("history") || "[]");
    let table = document.getElementById("historyTable");
    table.innerHTML = "";
    history.forEach(h => {
      table.innerHTML += `<tr>
        <td>${h.produk}</td>
        <td>${h.jenis}</td>
        <td>${h.tanggal}</td>
        <td>${h.harga}</td>
        <td>${h.status}</td>
      </tr>`;
    });
  }
}


