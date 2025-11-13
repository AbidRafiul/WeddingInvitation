document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const musicBtn = document.getElementById('musicBtn');
    const backgroundMusic = document.getElementById('background-music');
    const contentFrame = document.querySelector('.content-frame');

    let currentSectionIndex = 0;
    let isMusicPlaying = false;
    let activeTimeouts = []; // Untuk menyimpan ID timeout animasi

    // Fungsi untuk membersihkan semua timeout animasi yang sedang berjalan
    const clearActiveTimeouts = () => {
        activeTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
        activeTimeouts = [];
    };

    // Fungsi untuk menampilkan seluruh teks secara instan
    const revealAllText = (section) => {
        clearActiveTimeouts(); // Hentikan animasi yang sedang berjalan
        const elementsToAnimate = section.querySelectorAll('.animate-text');
        elementsToAnimate.forEach(el => {
            // Ambil teks asli dari atribut data-text
            const fullText = el.getAttribute('data-text');
            if (fullText) {
                el.innerHTML = fullText; // Tampilkan teks lengkap
            }
        });
    };

    // Fungsi untuk efek mengetik
    function typeWriter(element, speed) {
        const text = element.getAttribute('data-text');
        element.innerHTML = ''; // Kosongkan elemen
        let i = 0;

        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                const timeoutId = setTimeout(type, speed);
                activeTimeouts.push(timeoutId);
            }
        }
        type();
    }

    // Fungsi untuk menampilkan section tertentu dan animasinya
    function showSection(index) {
        clearActiveTimeouts(); // Hentikan animasi dari section sebelumnya

        sections.forEach((section, idx) => {
            section.classList.toggle('active', idx === index);
        });

        const currentSection = sections[index];
        const elementsToAnimate = currentSection.querySelectorAll('.animate-text');

        elementsToAnimate.forEach((el, i) => {
            // Simpan teks asli ke data-text jika belum ada
            if (!el.getAttribute('data-text')) {
                el.setAttribute('data-text', el.textContent.trim());
            }
            el.innerHTML = ''; // Kosongkan sebelum animasi dimulai

            const timeoutId = setTimeout(() => {
                typeWriter(el, 50); // Kecepatan mengetik (ms)
            }, i * 300); // Delay antar elemen
            activeTimeouts.push(timeoutId);
        });

        // Atur visibilitas tombol navigasi
        prevBtn.style.display = index === 0 ? 'none' : 'inline-block';
        nextBtn.style.display = index === sections.length - 1 ? 'none' : 'inline-block';
    }

    // Event listener untuk tombol navigasi
    nextBtn.addEventListener('click', () => {
        if (currentSectionIndex < sections.length - 1) {
            currentSectionIndex++;
            showSection(currentSectionIndex);
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentSectionIndex > 0) {
            currentSectionIndex--;
            showSection(currentSectionIndex);
        }
    });
    
    // Event listener untuk melewati animasi
    contentFrame.addEventListener('click', () => {
        revealAllText(sections[currentSectionIndex]);
    });

    // Event listener untuk tombol musik
    musicBtn.addEventListener('click', () => {
        if (!isMusicPlaying) {
            backgroundMusic.play().catch(e => console.log("Autoplay music failed:", e));
            musicBtn.textContent = 'Pause Music';
        } else {
            backgroundMusic.pause();
            musicBtn.textContent = 'Play Music';
        }
        isMusicPlaying = !isMusicPlaying;
    });

    // Tampilkan section pertama saat halaman dimuat
    showSection(currentSectionIndex);
});