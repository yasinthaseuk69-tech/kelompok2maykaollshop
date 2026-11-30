// =====================================
// JAVASCRIPT MAYKA OLLSHOP
// =====================================


// =====================================
// SISTEM KERANJANG BELANJA
// =====================================

// MENGAMBIL DATA KERANJANG
function ambilKeranjang() {
    try {
        let data = JSON.parse(localStorage.getItem("keranjang"));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}


// MENAMBAHKAN PRODUK
function tambahKeranjang(nama, harga) {

    let keranjang = ambilKeranjang();

    let produkAda = keranjang.find(item => item.nama === nama);

    if (produkAda) {
        produkAda.jumlah++;
    } else {
        keranjang.push({
            nama: nama,
            harga: Number(harga),
            jumlah: 1
        });
    }

    localStorage.setItem("keranjang", JSON.stringify(keranjang));

    updateKeranjang();

    alert(nama + " berhasil ditambahkan ke keranjang!");
}


// UPDATE JUMLAH KERANJANG
function updateKeranjang() {

    let keranjang = ambilKeranjang();

    let jumlah = keranjang.reduce(
        (total, item) => total + Number(item.jumlah || 0), 0
    );

    let elemen = document.getElementById("jumlahKeranjang");

    if (elemen) {
        elemen.innerText = jumlah;
    }
}


// =====================================
// SISTEM PENCARIAN PRODUK
// =====================================

function cariProduk() {

    let kolomCari = document.getElementById("cariProduk");

    if (!kolomCari) {
        return;
    }

    let input = kolomCari.value.toLowerCase().trim();

    let produk = document.querySelectorAll(".produk-card");

    produk.forEach(function(item) {

        let judul = item.querySelector("h3");

        if (judul) {
            let nama = judul.textContent.toLowerCase();

            item.style.display = nama.includes(input) ? "" : "none";
        }

    });

    let bagianProduk = document.getElementById("produk");

    if (bagianProduk) {
        bagianProduk.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// =====================================
// SISTEM LOGIN MAYKA OLLSHOP
// =====================================

function prosesLogin(event) {

    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let pesan = document.getElementById("pesan");

    // AKUN ADMIN PERCOBAAN
    let emailAdmin = "admin@maykaollshop.com";
    let passwordAdmin = "mayka123";

    if (
        email === emailAdmin &&
        password === passwordAdmin
    ) {

        alert("Login berhasil! Selamat datang di MAYKA OLLSHOP.");

        localStorage.setItem("statusLogin", "aktif");
        localStorage.setItem("namaPengguna", "Admin MAYKA OLLSHOP");

        window.location.href = "index.html";

    } else {

        if (pesan) {
            pesan.textContent = "Email atau password salah!";
            pesan.style.color = "red";
        }

    }
}


// =====================================
// MENJALANKAN SEMUA FUNGSI
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    // UPDATE KERANJANG
    updateKeranjang();

    // PENCARIAN DENGAN ENTER
    let pencarian = document.getElementById("cariProduk");

    if (pencarian) {

        pencarian.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {
                cariProduk();
            }

        });

    }

    // FORM LOGIN
    let formLogin = document.getElementById("formLogin");

    if (formLogin) {
        formLogin.addEventListener("submit", prosesLogin);
    }

});


// =====================================
// SINKRONISASI KERANJANG
// =====================================

window.addEventListener("storage", function(event) {

    if (event.key === "keranjang") {
        updateKeranjang();
    }

});

window.addEventListener("pageshow", function() {
    updateKeranjang();
});

window.addEventListener("focus", function() {
    updateKeranjang();
});


// =====================================
// AKHIR JAVASCRIPT MAYKA OLLSHOP
// =====================================