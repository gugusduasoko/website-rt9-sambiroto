// ============================================
// VARIABEL GLOBAL
// ============================================

let currentNewsPage = 1;
let currentWargaPage = 1;
let currentJadwalPage = 1;
let currentGaleriPage = 1;
let filteredWargaData = [...wargaData];

// ============================================
// INISIALISASI
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Tampilkan data awal
    displayNews(currentNewsPage);
    displayWarga(currentWargaPage);
    displayJadwal(currentJadwalPage);
    displayGaleri(currentGaleriPage);
    updateStats();
    
    // Event listeners
    setupEventListeners();
});

// ============================================
// SETUP EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Navigation links
    document.querySelectorAll('[data-section]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            scrollToSection(section);
            
            // Update active link
            document.querySelectorAll('[data-section]').forEach(l => {
                l.classList.remove('active');
            });
            this.classList.add('active');
            
            // Close hamburger menu
            if (hamburger) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Search warga
    const searchWarga = document.getElementById('searchWarga');
    if (searchWarga) {
        searchWarga.addEventListener('input', function() {
            searchWargaFunction(this.value);
        });
    }
    
    // Close modal on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
}

// ============================================
// NAVIGASI & SCROLL
// ============================================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// ============================================
// STATISTIK
// ============================================

function updateStats() {
    document.getElementById('statKK').textContent = wargaData.length;
    document.getElementById('statNews').textContent = newsData.length;
    document.getElementById('statJadwal').textContent = jadwalData.length;
}

// ============================================
// BERITA & PENGUMUMAN
// ============================================

function displayNews(page) {
    const newsGrid = document.getElementById('newsGrid');
    const startIndex = (page - 1) * NEWS_ITEMS_PER_PAGE;
    const endIndex = startIndex + NEWS_ITEMS_PER_PAGE;
    const newsToDisplay = newsData.slice(startIndex, endIndex);
    
    newsGrid.innerHTML = '';
    
    newsToDisplay.forEach(news => {
        const newsCard = createNewsCard(news);
        newsGrid.appendChild(newsCard);
    });
    
    // Update pagination
    updateNewsPagination();
}

function createNewsCard(news) {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
        <div class="news-card-header">
            <i class="fas ${news.icon}"></i>
            <div class="news-card-title">${news.title}</div>
        </div>
        <div class="news-card-body">
            <div class="news-date">
                <i class="fas fa-calendar"></i> ${formatDate(news.date)}
            </div>
            <div class="news-description">${news.description}</div>
            <div class="news-read-more" onclick="openNewsModal(${news.id})">
                Baca Selengkapnya →
            </div>
        </div>
    `;
    return card;
}

function updateNewsPagination() {
    const totalPages = Math.ceil(newsData.length / NEWS_ITEMS_PER_PAGE);
    const pagination = document.getElementById('newsPagination');
    pagination.innerHTML = '';
    
    if (totalPages <= 1) return;
    
    // Previous button
    const prevBtn = createPaginationButton('Previous', currentNewsPage > 1, () => {
        if (currentNewsPage > 1) {
            currentNewsPage--;
            displayNews(currentNewsPage);
        }
    });
    pagination.appendChild(prevBtn);
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = createPaginationButton(i, true, () => {
            currentNewsPage = i;
            displayNews(currentNewsPage);
        });
        if (i === currentNewsPage) {
            pageBtn.classList.add('active');
        }
        pagination.appendChild(pageBtn);
    }
    
    // Next button
    const nextBtn = createPaginationButton('Next', currentNewsPage < totalPages, () => {
        if (currentNewsPage < totalPages) {
            currentNewsPage++;
            displayNews(currentNewsPage);
        }
    });
    pagination.appendChild(nextBtn);
}

function openNewsModal(newsId) {
    const news = newsData.find(n => n.id === newsId);
    if (!news) return;
    
    const modalBody = document.getElementById('newsModalBody');
    modalBody.innerHTML = `
        <div>
            <h2 class="modal-title">${news.title}</h2>
            <div class="modal-date">
                <i class="fas fa-calendar"></i> ${formatDate(news.date)}
                <span> | ${news.category}</span>
            </div>
            <div class="modal-description" style="white-space: pre-wrap;">
                ${news.content}
            </div>
        </div>
    `;
    
    document.getElementById('newsModal').classList.add('active');
}

// ============================================
// WARGA
// ============================================

function displayWarga(page) {
    const tableBody = document.getElementById('wargaTableBody');
    const startIndex = (page - 1) * WARGA_ITEMS_PER_PAGE;
    const endIndex = startIndex + WARGA_ITEMS_PER_PAGE;
    const wargaToDisplay = filteredWargaData.slice(startIndex, endIndex);
    
    tableBody.innerHTML = '';
    
    if (wargaToDisplay.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem;">Tidak ada data warga</td></tr>';
        document.getElementById('wargaPagination').innerHTML = '';
        return;
    }
    
    wargaToDisplay.forEach((warga, index) => {
        const row = document.createElement('tr');
        const rowNumber = startIndex + index + 1;
        row.innerHTML = `
            <td>${rowNumber}</td>
            <td>${warga.nama}</td>
            <td>${warga.alamat}</td>
            <td>${warga.noKK}</td>
            <td>${warga.noIdentitas}</td>
        `;
        tableBody.appendChild(row);
    });
    
    // Update pagination
    updateWargaPagination();
}

function searchWargaFunction(searchTerm) {
    const term = searchTerm.toLowerCase();
    filteredWargaData = wargaData.filter(warga => 
        warga.nama.toLowerCase().includes(term) ||
        warga.alamat.toLowerCase().includes(term)
    );
    currentWargaPage = 1;
    displayWarga(currentWargaPage);
}

function updateWargaPagination() {
    const totalPages = Math.ceil(filteredWargaData.length / WARGA_ITEMS_PER_PAGE);
    const pagination = document.getElementById('wargaPagination');
    pagination.innerHTML = '';
    
    if (totalPages <= 1) return;
    
    // Previous button
    const prevBtn = createPaginationButton('Previous', currentWargaPage > 1, () => {
        if (currentWargaPage > 1) {
            currentWargaPage--;
            displayWarga(currentWargaPage);
        }
    });
    pagination.appendChild(prevBtn);
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = createPaginationButton(i, true, () => {
            currentWargaPage = i;
            displayWarga(currentWargaPage);
        });
        if (i === currentWargaPage) {
            pageBtn.classList.add('active');
        }
        pagination.appendChild(pageBtn);
    }
    
    // Next button
    const nextBtn = createPaginationButton('Next', currentWargaPage < totalPages, () => {
        if (currentWargaPage < totalPages) {
            currentWargaPage++;
            displayWarga(currentWargaPage);
        }
    });
    pagination.appendChild(nextBtn);
}

// ============================================
// JADWAL KEGIATAN
// ============================================

function displayJadwal(page) {
    const jadwalGrid = document.getElementById('jadwalGrid');
    const startIndex = (page - 1) * JADWAL_ITEMS_PER_PAGE;
    const endIndex = startIndex + JADWAL_ITEMS_PER_PAGE;
    const jadwalToDisplay = jadwalData.slice(startIndex, endIndex);
    
    jadwalGrid.innerHTML = '';
    
    jadwalToDisplay.forEach(jadwal => {
        const jadwalCard = createJadwalCard(jadwal);
        jadwalGrid.appendChild(jadwalCard);
    });
    
    // Update pagination
    updateJadwalPagination();
}

function createJadwalCard(jadwal) {
    const card = document.createElement('div');
    card.className = 'jadwal-card';
    
    const badgeClass = `badge-${jadwal.status}`;
    const badgeText = jadwal.status.charAt(0).toUpperCase() + jadwal.status.slice(1);
    
    card.innerHTML = `
        <div class="jadwal-header">
            <div class="jadwal-icon">
                <i class="fas ${jadwal.icon}"></i>
            </div>
            <div>
                <div class="jadwal-title">${jadwal.title}</div>
                <div class="jadwal-badge ${badgeClass}">${badgeText}</div>
            </div>
        </div>
        <div class="jadwal-details">
            <div><i class="fas fa-calendar"></i> ${formatDate(jadwal.date)}</div>
            <div><i class="fas fa-clock"></i> ${jadwal.time}</div>
            <div><i class="fas fa-map-marker-alt"></i> ${jadwal.location}</div>
        </div>
    `;
    return card;
}

function updateJadwalPagination() {
    const totalPages = Math.ceil(jadwalData.length / JADWAL_ITEMS_PER_PAGE);
    const pagination = document.getElementById('jadwalPagination');
    pagination.innerHTML = '';
    
    if (totalPages <= 1) return;
    
    // Previous button
    const prevBtn = createPaginationButton('Previous', currentJadwalPage > 1, () => {
        if (currentJadwalPage > 1) {
            currentJadwalPage--;
            displayJadwal(currentJadwalPage);
        }
    });
    pagination.appendChild(prevBtn);
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = createPaginationButton(i, true, () => {
            currentJadwalPage = i;
            displayJadwal(currentJadwalPage);
        });
        if (i === currentJadwalPage) {
            pageBtn.classList.add('active');
        }
        pagination.appendChild(pageBtn);
    }
    
    // Next button
    const nextBtn = createPaginationButton('Next', currentJadwalPage < totalPages, () => {
        if (currentJadwalPage < totalPages) {
            currentJadwalPage++;
            displayJadwal(currentJadwalPage);
        }
    });
    pagination.appendChild(nextBtn);
}

// ============================================
// GALERI
// ============================================

function displayGaleri(page) {
    const galeriGrid = document.getElementById('galeriGrid');
    const startIndex = (page - 1) * GALERI_ITEMS_PER_PAGE;
    const endIndex = startIndex + GALERI_ITEMS_PER_PAGE;
    const galeriToDisplay = galeriData.slice(startIndex, endIndex);
    
    galeriGrid.innerHTML = '';
    
    galeriToDisplay.forEach(foto => {
        const galeriCard = createGaleriCard(foto);
        galeriGrid.appendChild(galeriCard);
    });
    
    // Update pagination
    updateGaleriPagination();
}

function createGaleriCard(foto) {
    const card = document.createElement('div');
    card.className = 'galeri-card';
    card.innerHTML = `
        <img src="${foto.image}" alt="${foto.title}" class="galeri-image">
        <div class="galeri-overlay">
            <div class="galeri-overlay-icon">
                <i class="fas fa-eye"></i>
            </div>
            <div class="galeri-overlay-text">Lihat Galeri</div>
        </div>
    `;
    
    card.addEventListener('click', () => openGaleriModal(foto.id));
    
    return card;
}

function openGaleriModal(fotoId) {
    const foto = galeriData.find(f => f.id === fotoId);
    if (!foto) return;
    
    document.getElementById('galeriModalImage').src = foto.image;
    document.getElementById('galeriModalCaption').innerHTML = `
        <h3 style="margin-bottom: 0.5rem; color: var(--primary-color);">${foto.title}</h3>
        <p style="color: var(--text-light); margin-bottom: 0.5rem;">
            <i class="fas fa-calendar"></i> ${formatDate(foto.date)}
        </p>
        <p style="color: var(--text-dark); line-height: 1.6;">${foto.description}</p>
    `;
    
    document.getElementById('galeriModal').classList.add('active');
}

function updateGaleriPagination() {
    const totalPages = Math.ceil(galeriData.length / GALERI_ITEMS_PER_PAGE);
    const pagination = document.getElementById('galeriPagination');
    pagination.innerHTML = '';
    
    if (totalPages <= 1) return;
    
    // Previous button
    const prevBtn = createPaginationButton('Previous', currentGaleriPage > 1, () => {
        if (currentGaleriPage > 1) {
            currentGaleriPage--;
            displayGaleri(currentGaleriPage);
        }
    });
    pagination.appendChild(prevBtn);
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = createPaginationButton(i, true, () => {
            currentGaleriPage = i;
            displayGaleri(currentGaleriPage);
        });
        if (i === currentGaleriPage) {
            pageBtn.classList.add('active');
        }
        pagination.appendChild(pageBtn);
    }
    
    // Next button
    const nextBtn = createPaginationButton('Next', currentGaleriPage < totalPages, () => {
        if (currentGaleriPage < totalPages) {
            currentGaleriPage++;
            displayGaleri(currentGaleriPage);
        }
    });
    pagination.appendChild(nextBtn);
}

// ============================================
// MODAL
// ============================================

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Tutup modal ketika tekan ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

function createPaginationButton(text, enabled, callback) {
    const btn = document.createElement('button');
    btn.className = 'pagination-btn';
    btn.textContent = text;
    btn.disabled = !enabled;
    
    if (enabled) {
        btn.addEventListener('click', callback);
    }
    
    return btn;
}

function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        timeZone: 'UTC'
    };
    const date = new Date(dateString + 'T00:00:00Z');
    return date.toLocaleDateString('id-ID', options);
}

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
