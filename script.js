$(document).ready(function(){
    // Inisialisasi AOS (Animasi saat scroll)
    AOS.init({
        duration: 1000,
        once: true
    });

    // Inisialisasi Slick Carousel
    $('.slick-gallery').slick({
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 600,
                settings: { slidesToShow: 1 }
            }
        ]
    });

    // Dark/Light Mode Toggle
    $('#mode-btn').click(function(){
        $('body').toggleClass('light-theme');
        $(this).find('i').toggleClass('fa-moon fa-sun');
    });
});

// Fungsi Modal Gambar
function openImg(src, title, caption) {
    $('#modal-img').attr('src', src);
    $('#modal-caption').html(`<strong>${title}</strong><br>${caption}`);
    $('#modal').fadeIn();
}

function closeImg() {
    $('#modal').fadeOut();
}

// Fungsi Simpan Pesan (Sederhana)
function addMessage() {
    const name = $('#name').val();
    const msg = $('#message').val();
    if(name && msg) {
        const html = `
            <div class="message-card" style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 10px; margin-top: 15px; border-left: 4px solid #3282b8;">
                <strong>${name}</strong>
                <p style="font-size: 0.9rem; opacity: 0.8;">${msg}</p>
            </div>
        `;
        $('#messages-list').prepend(html);
        $('#name').val('');
        $('#message').val('');
    } else {
        alert("Isi nama dan pesan dulu ya!");
    }
}

// Fungsi Membuka Modal
function openImg(src, title, caption) {
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modal-img");
    const captionText = document.getElementById("modal-caption");

    modal.style.display = "block";
    modalImg.src = src;
    captionText.innerHTML = `<h3 style="color:white; margin-bottom:5px;">${title}</h3><p>${caption}</p>`;
    
    // Mencegah scroll pada body saat modal buka
    document.body.style.overflow = "hidden";
}

// Fungsi Menutup Modal
function closeImg() {
    const modal = document.getElementById("modal");
    modal.style.display = "none";
    
    // Mengaktifkan kembali scroll
    document.body.style.overflow = "auto";
}

// Menutup modal jika user klik di luar area gambar
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target == modal) {
        closeImg();
    }
}