(function() {
    'use strict';

    // ===== DATA GAMBAR =====
    const images = [
        { 
            images:'Ghazy.jpg', 
            title: 'senja di bukit', 
            // Menggunakan placeholder gambar dengan warna dan teks yang berbeda
            color: '#b38b7a',
            
        },
        { 
            title: 'tawa di dermaga', 
            color: '#8f9eb5',
            emoji: '⛵'
        },
        { 
            title: 'pelangi sore', 
            color: '#b7a07e',
            emoji: '🌈'
        },
        { 
            title: 'kafe kecil', 
            color: '#a8827a',
            emoji: '☕'
        },
        { 
            title: 'jalan setapak', 
            color: '#8aa38a',
            emoji: '🍂'
        },
        { 
            title: 'pantai senyap', 
            color: '#c9a87b',
            emoji: '🏖️'
        },
        { 
            title: 'kota di malam', 
            color: '#b3826a',
            emoji: '🌃'
        },
        { 
            title: 'perahu nelayan', 
            color: '#7f8b9e',
            emoji: '🚣'
        },
        { 
            title: 'hutan pinus', 
            color: '#b79777',
            emoji: '🌲'
        },
        { 
            title: 'jalan kenangan', 
            color: '#9b7d80',
            emoji: '👣'
        }
    ];

    // ===== ELEMEN DOM =====
    const gallery = document.getElementById('galleryGrid');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const closeModalBtn = document.getElementById('closeModal');
    const nextBtn = document.getElementById('nextModalBtn');

    let currentIndex = 0;

    // ===== BANGUN GALERI =====
    function buildGallery() {
        for (let i = 0; i < images.length; i++) {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.setAttribute('data-img', (i + 1).toString());
            div.setAttribute('data-index', i);

            // Tampilkan emoji di thumbnail
            const icon = document.createElement('span');
            icon.style.fontSize = '3rem';
            icon.textContent = images[i].emoji;
            div.appendChild(icon);

            // Event klik
            div.addEventListener('click', function() {
                openModal(i);
            });

            gallery.appendChild(div);
        }
    }
    buildGallery();

    // ===== FUNGSI MODAL =====
    function openModal(index) {
        const data = images[index];
        
        // Buat gambar dengan efek yang lebih hidup
        // Menggunakan canvas untuk membuat gambar unik
        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        
        // Background dengan gradien
        const gradient = ctx.createLinearGradient(0, 0, 400, 400);
        gradient.addColorStop(0, data.color);
        gradient.addColorStop(1, darkenColor(data.color, 30));
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 400, 400);
        
        // Tambahkan pola dekoratif
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        for (let i = 0; i < 20; i++) {
            ctx.beginPath();
            ctx.arc(
                Math.random() * 400,
                Math.random() * 400,
                Math.random() * 30 + 5,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }
        
        // Tambahkan emoji besar di tengah
        ctx.font = '100px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 20;
        ctx.fillText(data.emoji, 200, 200);
        
        // Tambahkan efek bingkai
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, 360, 360);
        
        // Konversi canvas ke gambar
        modalImg.style.backgroundImage = `url(${canvas.toDataURL()})`;
        modalImg.style.backgroundSize = 'cover';
        modalImg.style.backgroundPosition = 'center';

        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        currentIndex = index;
        modalOverlay.classList.add('show');
    }

    // Fungsi untuk menggelapkan warna
    function darkenColor(hex, amount) {
        let r = parseInt(hex.slice(1,3), 16);
        let g = parseInt(hex.slice(3,5), 16);
        let b = parseInt(hex.slice(5,7), 16);
        
        r = Math.max(0, r - amount);
        g = Math.max(0, g - amount);
        b = Math.max(0, b - amount);
        
        return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
    }

    function closeModal() {
        modalOverlay.classList.remove('show');
    }

    function nextModal() {
        const next = (currentIndex + 1) % images.length;
        openModal(next);
    }

    // ===== EVENT LISTENER =====
    closeModalBtn.addEventListener('click', closeModal);

    nextBtn.addEventListener('click', nextModal);

    // Tutup modal jika klik di luar box
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Tutup modal dengan tombol ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('show')) {
            closeModal();
        }
    });

    // ===== NAVIGASI SECTION =====
    const navLinks = document.querySelectorAll('nav a');
    const sections = {
        home: document.getElementById('home'),
        about: document.getElementById('about'),
        picture: document.getElementById('picture'),
        contact: document.getElementById('contact')
    };

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;

            // Sembunyikan semua section
            Object.values(sections).forEach(sec => {
                if (sec) sec.classList.remove('active');
            });

            // Tampilkan section yang dipilih
            if (sections[page]) {
                sections[page].classList.add('active');
            }

            // Tutup modal jika terbuka
            closeModal();
        });
    });

    // ===== ANIMASI UCAPAN DI HOME =====
    const greeting = document.getElementById('greetingText');
    const messages = [
        'selamat datang, kenangan kita hidup ✦',
        'setiap momen berbisik ~',
        'masa lalu tersenyum padamu',
        'kenangan abadi, selalu ada',
        '🥰 hari ini, esok, dan nanti'
    ];
    let msgIndex = 0;
    setInterval(() => {
        msgIndex = (msgIndex + 1) % messages.length;
        greeting.textContent = messages[msgIndex];
    }, 4000);

})();