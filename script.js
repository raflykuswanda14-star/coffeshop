function pesanKopi() {
    alert("Terima kasih telah memilih Coffee Shop!");
}

function sapaPelanggan() {
    let nama = document.getElementById("nama").value;
    let hasil = document.getElementById("hasil");

    if (nama === "") {
        hasil.innerHTML = "Silakan masukkan nama terlebih dahulu.";
    } else {
        hasil.innerHTML = "Halo, " + nama + "! Terima kasih telah mengunjungi Coffee Shop ☕";
    }
}