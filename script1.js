document.addEventListener('DOMContentLoaded', function() {
    
    // === Cek Otentikasi Terlebih Dahulu ===
    const isMainPage = document.getElementById('main-content');
    // MENGGUNAKAN sessionStorage AGAR RESET SAAT TAB DITUTUP
    if (isMainPage && sessionStorage.getItem("cinemaLogin") !== "true") {
        window.location.href = "Login.html";
        return;
    }

    // =========================================================
    // LOGIKA HALAMAN LOGIN (Hanya jalan di Login.html)
    // =========================================================
    const formLogin = document.getElementById('formLogin');
    if (formLogin) {
        if (sessionStorage.getItem("cinemaLogin") === "true") {
            window.location.href = "Index.html";
            return;
        }

        formLogin.addEventListener('submit', function(event) {
            event.preventDefault();
            const username = document.getElementById('username').value;
            
            // Simpan data login sementara
            sessionStorage.setItem("cinemaLogin", "true");
            sessionStorage.setItem("cinemaUser", username);
            
            window.location.href = "Index.html";
        });
    }

    // =========================================================
    // LOGIKA HALAMAN UTAMA (Hanya jalan di Index.html)
    // =========================================================
    if (isMainPage) {
        // 1. Tampilkan Nama User
        const username = sessionStorage.getItem("cinemaUser");
        document.getElementById('sapaanUser').innerHTML = `Halo <strong>${username}</strong>! Silakan pilih film untuk melihat detail dan memesan tiket.`;
        
        const inputNamaPesan = document.getElementById('nama');
        if (inputNamaPesan) inputNamaPesan.value = username;

        // 2. Tombol Logout
        const btnLogout = document.getElementById('btnLogout');
        if (btnLogout) {
            btnLogout.addEventListener('click', function() {
                sessionStorage.removeItem("cinemaLogin");
                sessionStorage.removeItem("cinemaUser");
                window.location.href = "Login.html";
            });
        }

        // --- Variabel Elemen Index ---
        const formPage = document.getElementById('form-page');
        const movieDetailPage = document.getElementById('movie-detail-page');
        const successPage = document.getElementById('success-page');
        const formBioskop = document.getElementById('formBioskop');
        const hiddenFilmTitle = document.getElementById('hiddenFilmTitle');
        const btnKembali = document.getElementById('btnKembali');
        const btnHome = document.getElementById('btnHome');
        const searchInput = document.getElementById('searchInput');
        const genreItems = document.querySelectorAll('.genre-item');
        const movieCards = document.querySelectorAll('.movie-card');

// --- Database Film ---
        const movieData = {
            "Spider-Man: Beyond": {
                tema: "Pahlawan Super, Multiverse, Action", genre: "Action / Sci-Fi", rating: "8.5 / 10",
                sinopsis: "Miles Morales kembali berpetualang melintasi batas multiverse. Ia harus bekerja sama dengan varian Spider-Man lainnya untuk menghentikan ancaman super yang bisa menghancurkan tatanan realitas.",
                harga: "Rp 50.000",
                image: "sapidermen.jpg" 
            },
            "The Conjuring 4": {
                tema: "Supranatural, Pengusiran Setan, Misteri", genre: "Horror / Thriller", rating: "7.8 / 10",
                sinopsis: "Ed dan Lorraine Warren menghadapi kasus demonologi paling mengerikan yang pernah mereka tangani. Mereka harus menyelamatkan jiwa seorang anak sekaligus menguji iman mereka hingga ke batas akhir.",
                harga: "Rp 45.000",
                image: "konjuring4.jpg" 
            },
            "Dune: Part Three": {
                tema: "Perang Antar Galaksi, Politik, Bertahan Hidup", genre: "Sci-Fi / Adventure", rating: "9.0 / 10",
                sinopsis: "Perjalanan epik Paul Atreides berlanjut. Kini sebagai pemimpin Fremen, ia memimpin perang suci melintasi alam semesta untuk mengubah masa depan yang hanya bisa ia lihat sendiri.",
                harga: "Rp 60.000",
                image: "Gambar_Dune.jpg"
            },
            "Kung Fu Panda 4": {
                tema: "Bela Diri, Persahabatan, Pencarian Jati Diri", genre: "Animation / Comedy", rating: "8.2 / 10",
                sinopsis: "Po sang Dragon Warrior kini ditugaskan untuk menjadi pemimpin spiritual Lembah Damai. Ia harus melatih penerusnya sambil menghadapi penyihir jahat yang dapat memanggil kembali semua musuh lamanya.",
                harga: "Rp 40.000",
                image: "panda4.jpg" 
            }
        };

        // ... (KODE LAINNYA TETAP SAMA) ...

        // 4. Buka Detail Film (Diperbarui untuk mendukung gambar)
        movieCards.forEach(card => {
            card.addEventListener('click', function() {
                const title = this.getAttribute('data-title');
                const data = movieData[title];

                if (data) {
                    document.getElementById('detailTitle').innerText = title;
                    document.getElementById('detailTheme').innerText = data.tema;
                    document.getElementById('detailGenre').innerText = data.genre;
                    document.getElementById('detailRating').innerText = data.rating;
                    document.getElementById('detailSynopsis').innerText = data.sinopsis;
                    document.getElementById('detailPriceDisplay').innerText = `(${data.harga})`;
                    hiddenFilmTitle.value = title;

                    // Logika memunculkan gambar
                    const detailImage = document.getElementById('detailImage');
                    if (data.image) {
                        detailImage.src = data.image;
                        detailImage.style.display = 'block'; // Tampilkan jika ada fotonya
                    } else {
                        detailImage.style.display = 'none';  // Sembunyikan jika tidak ada foto
                    }

                    formPage.style.display = 'none';
                    movieDetailPage.style.display = 'block';
                    window.scrollTo(0, 0);
                }
            });
        });

        // 4. Buka Detail Film
        movieCards.forEach(card => {
            card.addEventListener('click', function() {
                const title = this.getAttribute('data-title');
                const data = movieData[title];

                if (data) {
                    document.getElementById('detailTitle').innerText = title;
                    document.getElementById('detailTheme').innerText = data.tema;
                    document.getElementById('detailGenre').innerText = data.genre;
                    document.getElementById('detailRating').innerText = data.rating;
                    document.getElementById('detailSynopsis').innerText = data.sinopsis;
                    document.getElementById('detailPriceDisplay').innerText = `(${data.harga})`;
                    hiddenFilmTitle.value = title;

                    formPage.style.display = 'none';
                    movieDetailPage.style.display = 'block';
                    window.scrollTo(0, 0);
                }
            });
        });

        // 5. Fitur Search & Filter
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                const query = this.value.toLowerCase();
                genreItems.forEach(g => g.classList.remove('active'));
                if(genreItems[0]) genreItems[0].classList.add('active');

                movieCards.forEach(card => {
                    const judulFilm = card.querySelector('.card-content h4').innerText.toLowerCase();
                    card.style.display = judulFilm.includes(query) ? 'block' : 'none';
                });
            });
        }

        genreItems.forEach(item => {
            item.addEventListener('click', function(event) {
                event.preventDefault(); 
                if (formPage.style.display === 'none') {
                    movieDetailPage.style.display = 'none';
                    successPage.style.display = 'none';
                    formPage.style.display = 'block';
                }
                searchInput.value = '';
                genreItems.forEach(g => g.classList.remove('active'));
                this.classList.add('active');

                const rawText = this.innerText.toLowerCase();
                const isAllGenres = rawText.includes('all');
                const genreTerpilih = rawText.replace(/[^\w\s-]/gi, '').trim(); 

                movieCards.forEach(card => {
                    const genreFilm = card.querySelector('.card-content p').innerText.toLowerCase();
                    card.style.display = (isAllGenres || genreFilm.includes(genreTerpilih)) ? 'block' : 'none';
                });
            });
        });

        // 6. Submit Pembayaran
        if (formBioskop) {
            formBioskop.addEventListener('submit', function(event) {
                event.preventDefault(); 
                document.getElementById('tampilNama').innerText = inputNamaPesan.value;
                document.getElementById('tampilFilm').innerText = hiddenFilmTitle.value;
                document.getElementById('tampilJam').innerText = document.getElementById('jam').value;
                document.getElementById('tampilJumlah').innerText = document.getElementById('jumlah').value + " Tiket";

                movieDetailPage.style.display = 'none';
                successPage.style.display = 'block';
                window.scrollTo(0, 0); 
            });
        }

        // 7. Pesan Tiket Lagi
        if (btnKembali) {
            btnKembali.addEventListener('click', function() {
                formBioskop.reset(); 
                inputNamaPesan.value = username; 
                
                searchInput.value = ''; 
                genreItems.forEach(g => g.classList.remove('active'));
                if(genreItems[0]) genreItems[0].classList.add('active');
                movieCards.forEach(card => card.style.display = 'block'); 

                successPage.style.display = 'none';
                formPage.style.display = 'block'; 
                window.scrollTo(0, 0);
            });
        }
    }
    
});
// =========================================================
        // 8. LOGIKA FORMULIR KONTAK (Kirim ke Email Pribadi)
        // =========================================================
        const formContact = document.getElementById('formContact');
        
        if (formContact) {
            formContact.addEventListener('submit', function(event) {
                event.preventDefault(); // Mencegah halaman me-reload
                
                // Ambil data yang diketik oleh pengunjung
                const nama = document.getElementById('namaContact').value;
                const emailPengirim = document.getElementById('emailContact').value;
                const pesan = document.getElementById('pesanContact').value;
                
                // Atur email tujuan Anda di sini
                const emailTujuan = "lgkuuhaku@gmail.com";
                
                // Buat Subjek dan Isi Pesan (Body)
                const subject = `Pesan Baru dari Website Cinema Ryino - ${nama}`;
                const body = `Halo Admin Cinema Ryino,\n\nSaya ${nama} (${emailPengirim}) ingin menyampaikan pesan berikut:\n\n"${pesan}"\n\nTerima kasih.`;
                
                // Gabungkan semuanya dan buka aplikasi Email
                // encodeURIComponent digunakan agar spasi dan enter (baris baru) terbaca dengan benar di email
                const mailtoLink = `mailto:${emailTujuan}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                
                window.location.href = mailtoLink;
                
                // Opsional: Kosongkan form setelah diklik
                formContact.reset();
            });
        }
        // --- RUMUS MATEMATIKA HARGA ---
    let hargaTiketSatuan = 0; // Variabel untuk menyimpan harga 1 tiket

    // Fungsi mengubah "Rp 50.000" menjadi angka biasa "50000"
    function angkaMurni(hargaTeks) {
        return parseInt(hargaTeks.replace(/[^0-9]/g, ''), 10);
    }

    // Fungsi mengubah angka "50000" menjadi teks cantik "Rp 50.000"
    function formatRupiah(angka) {
        return 'Rp ' + angka.toLocaleString('id-ID');
    }

    // A. Efek Real-time saat mengetik jumlah tiket (Total berubah di tombol)
    const inputJumlah = document.getElementById('jumlah');
    const displayHarga = document.getElementById('detailPriceDisplay');
    
    if (inputJumlah && displayHarga) {
        inputJumlah.addEventListener('input', function() {
            const jumlahDibeli = parseInt(this.value) || 0;
            const totalSesaat = hargaTiketSatuan * jumlahDibeli;
            
            if (jumlahDibeli > 0) {
                displayHarga.innerText = `(${formatRupiah(totalSesaat)})`;
            } else {
                displayHarga.innerText = `(${formatRupiah(hargaTiketSatuan)})`;
            }
        });
    }

    // B. Ambil harga tiket saat film pertama kali diklik
    movieCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            const data = movieData[title];

            if (data) {
                // ... (kode pengisian teks sinopsis dll tetap jalan di sini) ...
                document.getElementById('detailTitle').innerText = title;
                document.getElementById('detailTheme').innerText = data.tema;
                document.getElementById('detailGenre').innerText = data.genre;
                document.getElementById('detailRating').innerText = data.rating;
                document.getElementById('detailSynopsis').innerText = data.sinopsis;
                hiddenFilmTitle.value = title;
                
                // Simpan harga 1 tiket ke memori
                hargaTiketSatuan = angkaMurni(data.harga);
                
                // Reset kolom jumlah dan kembalikan harga awal di tombol
                inputJumlah.value = "";
                displayHarga.innerText = `(${data.harga})`;

                // Munculkan foto jika ada
                const detailImage = document.getElementById('detailImage');
                if (detailImage) {
                    if (data.image) {
                        detailImage.src = data.image;
                        detailImage.style.display = 'block';
                    } else {
                        detailImage.style.display = 'none';
                    }
                }

                formPage.style.display = 'none';
                movieDetailPage.style.display = 'block';
                window.scrollTo(0, 0);
            }
        });
    });

    // 5. PROSES SUBMIT PEMESANAN TIKET (Menampilkan Total di Struk)
    formBioskop.addEventListener('submit', function(event) {
        event.preventDefault(); 
        const filmTerpilih = hiddenFilmTitle.value;
        const namaPemesan = inputNamaPesan.value;
        const jumlahTiket = parseInt(document.getElementById('jumlah').value) || 0;
        const jamTayang = document.getElementById('jam').value;

        // Hitung matematika akhir: Total = Harga x Jumlah
        const totalHargaAkhir = hargaTiketSatuan * jumlahTiket;

        // Cetak tulisan ke Struk
        document.getElementById('tampilNama').innerText = namaPemesan;
        document.getElementById('tampilFilm').innerText = filmTerpilih;
        document.getElementById('tampilJam').innerText = jamTayang;
        document.getElementById('tampilJumlah').innerText = jumlahTiket + " Tiket";
        
        // Cetak Total Uang ke Struk
        const tampilTotal = document.getElementById('tampilTotalHarga');
        if (tampilTotal) {
            tampilTotal.innerText = formatRupiah(totalHargaAkhir);
        }

        movieDetailPage.style.display = 'none';
        successPage.style.display = 'block';
        window.scrollTo(0, 0); 
    });