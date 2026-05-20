// Proteksi Tambahan: Mencegah Debugging
setInterval(function () {
    checkDebugger();
}, 1000);

function checkDebugger() {
    const startTime = new Date().getTime();
    debugger; // Jika DevTools terbuka, script akan berhenti di sini
    const endTime = new Date().getTime();
    if (endTime - startTime > 100) {
        document.body.innerHTML = "<h1>Akses Dilarang: Tindakan Ilegal Terdeteksi</h1>";
    }
}

const overlay = document.getElementById('privacy-overlay');
const body = document.querySelector('body');

// 1. Deteksi saat kursor keluar jendela atau browser kehilangan fokus
window.addEventListener('blur', () => {
    overlay.style.display = 'flex';
    // Menghitamkan seluruh konten asli di belakang overlay
    document.querySelectorAll('section, nav, footer, header').forEach(el => {
        el.classList.add('content-blur');
    });
});

// 2. Mengembalikan tampilan saat user kembali fokus ke web
window.addEventListener('focus', () => {
    overlay.style.display = 'none';
    document.querySelectorAll('section, nav, footer, header').forEach(el => {
        el.classList.remove('content-blur');
    });
});

// 3. Tambahan: Deteksi tombol Print Screen (PrtSc)
window.addEventListener('keyup', (e) => {
    if (e.key === 'PrintScreen') {
        navigator.clipboard.writeText(''); // Hapus isi clipboard
        alert('Screenshot dilarang!');
    }
});
// Fungsi untuk mengaburkan seluruh halaman
function aktifkanModePanik() {
    document.body.classList.add('panic-blur');
}

// Fungsi untuk mengembalikan tampilan
function matikanModePanik() {
    document.body.classList.remove('panic-blur');
}

// 1. Deteksi Tombol Shortcut Snipping Tool (Win + Shift + S)
window.addEventListener('keydown', function(e) {
    // 91 = Tombol Windows, 16 = Shift, 44 = PrintScreen
    if (e.keyCode == 91 || e.keyCode == 16 || e.keyCode == 44) {
        aktifkanModePanik();
    }
    
    // Deteksi Ctrl+P (Print ke PDF juga sering dipakai untuk nyolong konten)
    if (e.ctrlKey && e.keyCode == 80) {
        e.preventDefault();
        aktifkanModePanik();
        alert("Pencetakan dokumen dilarang!");
    }
});

// 2. Jika user melepas tombol, tunggu sebentar baru tampilkan lagi
window.addEventListener('keyup', function() {
    setTimeout(matikanModePanik, 1000); // Jeda 1 detik agar proses jepretan selesai dalam kondisi blur
});

// 3. Tambahan: Deteksi jika jendela kehilangan fokus (Saat Snipping Tool aktif)
window.addEventListener('blur', aktifkanModePanik);
window.addEventListener('focus', matikanModePanik);




function showAlert(msg) {
    alert(msg);
}

function validateForm(e) {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    const btn = document.querySelector('.btn-submit');

    // Animasi sederhana pada tombol saat kirim
    btn.innerHTML = "Sedang Mengirim...";
    btn.style.opacity = "0.7";

    setTimeout(() => {
        alert("Terima kasih " + nama + "! Permintaan Anda telah kami terima.");
        btn.innerHTML = "Kirim Pesan";
        btn.style.opacity = "1";
        document.getElementById('contactForm').reset();
    }, 1500);
}

function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.style.display = (nav.style.display === "flex") ? "none" : "flex";
    nav.style.flexDirection = "column";
    nav.style.position = "absolute";
    nav.style.top = "70px";
    nav.style.left = "0";
    nav.style.width = "100%";
    nav.style.background = "#0f172a";
    nav.style.padding = "20px";
}

function mulaiProyekAksi() {
    // 1. Alert penyambutan
    // alert("Bagus! Mari rancang alat IoT impian Anda bersama kami.");

    // 2. Scroll halus ke bagian kontak
    const kontakSection = document.getElementById('kontak');
    kontakSection.scrollIntoView({ behavior: 'smooth' });

    // 3. Memberikan fokus otomatis ke input Nama setelah scroll selesai
    setTimeout(() => {
        const inputNama = document.getElementById('nama');
        inputNama.focus();

        // Tambahkan efek visual sedikit agar client tahu di mana harus mengetik
        inputNama.style.border = "2px solid #00f2fe";
        inputNama.style.boxShadow = "0 0 15px rgba(0, 242, 254, 0.5)";

        // Kembalikan ke normal setelah 2 detik
        setTimeout(() => {
            inputNama.style.border = "1px solid rgba(255,255,255,0.1)";
            inputNama.style.boxShadow = "none";
        }, 2000);
    }, 800); // Menunggu scroll selesai (800ms)
}



function validateForm(e) {
    e.preventDefault();

    // --- PENGATURAN WHATSAPP ---
    const nomorAdmin = "6285692809583"; // GANTI dengan nomor WA kamu (awali dengan 62)

    // Ambil data dari form
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const pesan = document.getElementById('pesan').value;
    const btn = document.querySelector('.btn-submit');

    // Validasi sederhana
    if (nama === "" || pesan === "") {
        alert("Mohon isi Nama dan Pesan Anda.");
        return false;
    }

    // Animasi Loading pada tombol
    btn.innerHTML = "Membuka WhatsApp...";
    btn.style.opacity = "0.7";

    // Susun Pesan untuk WhatsApp
    // %0A adalah kode untuk baris baru (Enter)
    const teksWA = "Halo Admin IoT Tech,%0A%0A" +
        "Saya ingin memesan jasa otomatisasi:%0A%0A" +
        "*Nama:* " + nama + "%0A" +
        "*Email:* " + email + "%0A" +
        "*Pesan:* " + pesan + "%0A%0A" +
        "Mohon segera direspon, terima kasih!";

    // Link WhatsApp API
    const linkWA = "https://wa.me/" + nomorAdmin + "?text=" + teksWA;

    // Aksi setelah delay singkat (untuk simulasi loading)
    setTimeout(() => {
        // Membuka WhatsApp di tab baru
        window.open(linkWA, '_blank');

        // Reset form dan tombol
        btn.innerHTML = "Kirim Pesan";
        btn.style.opacity = "1";
        document.getElementById('contactForm').reset();

        // alert("Pesan telah disiapkan di WhatsApp Anda.");
    }, 1000);
}



// Variabel global untuk menyimpan hasil hitungan
let estimasiHarga = "0";

function hitungBiaya() {
    const pilihan = document.getElementById('tingkatKesulitan');
    const harga = pilihan.value;
    const teksHarga = pilihan.options[pilihan.selectedIndex].text;

    // Format mata uang Rupiah
    const formatter = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
    });

    estimasiHarga = formatter.format(harga);
    document.getElementById('hasilHitung').innerText = "Estimasi: " + estimasiHarga;

    // Efek alert kecil
    // alert("Estimasi biaya untuk kategori " + teksHarga + " adalah " + estimasiHarga);
}

// Update fungsi kirim WA untuk menyertakan hasil hitungan
function validateForm(e) {
    e.preventDefault();

    const nomorAdmin = "6285692809583"; // GANTI NOMOR WA DISINI
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const pesan = document.getElementById('pesan').value;
    const btn = document.querySelector('.btn-submit');

    btn.innerHTML = "Membuka WhatsApp...";

    const teksWA = "Halo Admin Rasyid,%0A%0A" +
        "*Nama:* " + nama + "%0A" +
        "*Email:* " + email + "%0A" +
        "*Estimasi Biaya:* " + estimasiHarga + "%0A" +
        "*Detail Proyek:* " + pesan + "%0A%0A" +
        "Mohon segera direspon.";

    const linkWA = "https://wa.me/" + nomorAdmin + "?text=" + teksWA;

    setTimeout(() => {
        window.open(linkWA, '_blank');
        btn.innerHTML = "Kirim Pesan";
        document.getElementById('contactForm').reset();
    }, 1000);
}




// 1. Menonaktifkan Klik Kanan (Context Menu)
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    alert("Maaf, fitur klik kanan dinonaktifkan untuk melindungi konten.");
});

// 2. Menonaktifkan Tombol Pintas (Ctrl+C, Ctrl+U, Ctrl+S, F12)
document.onkeydown = function(e) {
    // Disable F12 (Developer Tools)
    if (e.keyCode == 123) {
         alert("Maaf, melihat kode sumber dinonaktifkan.");
        return false;
    }
    // Disable Ctrl+Shift+I (Inspect)
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    // Disable Ctrl+Shift+J (Console)
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    // Disable Ctrl+U (View Source)
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        alert("Maaf, melihat kode sumber dinonaktifkan.");
        return false;
    }
    // Disable Ctrl+C (Copy)
    if (e.ctrlKey && e.keyCode == 'C'.charCodeAt(0)) {
        alert("Maaf, dilarang menyalin konten website ini.");
        return false;
    }
    // Disable Ctrl+S (Save)
    if (e.ctrlKey && e.keyCode == 'S'.charCodeAt(0)) {
        return false;
    }
};
