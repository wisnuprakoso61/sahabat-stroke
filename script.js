// Global variables
let currentUser = null;
let speechSynthesis = window.speechSynthesis;
let currentSpeech = null;
let independenceChart = null;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Apply saved preferences
    applySavedPreferences();
    
    // Initialize page-specific functionality
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'index':
            initializeHomePage();
            break;
        case 'exercises':
            initializeExercisesPage();
            break;
        case 'education':
            initializeEducationPage();
            break;
        case 'schedule':
            initializeSchedulePage();
            break;
        case 'emergency':
            initializeEmergencyPage();
            break;
        case 'monitoring':
            initializeMonitoringPage();
            break;
    }
    
    // Initialize global components
    initializeAccessibilityToggles();
    initializeServiceWorker();
    
    // Initialize focus management
    initializeFocusManagement();
}

function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop().split('.')[0];
    return filename || 'index';
}

// Accessibility functions
function initializeAccessibilityToggles() {
    const largeTextToggle = document.getElementById('toggle-large-text');
    const highContrastToggle = document.getElementById('toggle-high-contrast');
    
    if (largeTextToggle) {
        largeTextToggle.addEventListener('click', toggleLargeText);
    }
    
    if (highContrastToggle) {
        highContrastToggle.addEventListener('click', toggleHighContrast);
    }
}

function toggleLargeText() {
    const body = document.body;
    const toggle = document.getElementById('toggle-large-text');
    const isActive = body.classList.toggle('large-text-mode');
    
    toggle.setAttribute('aria-pressed', isActive.toString());
    
    // Save preference
    localStorage.setItem('large-text-mode', isActive.toString());
    
    // Update toggle text
    const icon = toggle.querySelector('.toggle-icon');
    icon.textContent = isActive ? '🔍' : '🔍';
}

function toggleHighContrast() {
    const body = document.body;
    const toggle = document.getElementById('toggle-high-contrast');
    const isActive = body.classList.toggle('high-contrast-mode');
    
    toggle.setAttribute('aria-pressed', isActive.toString());
    
    // Save preference
    localStorage.setItem('high-contrast-mode', isActive.toString());
    
    // Update toggle text
    const icon = toggle.querySelector('.toggle-icon');
    icon.textContent = isActive ? '🌓' : '🌓';
}

function applySavedPreferences() {
    const largeTextMode = localStorage.getItem('large-text-mode') === 'true';
    const highContrastMode = localStorage.getItem('high-contrast-mode') === 'true';
    
    if (largeTextMode) {
        document.body.classList.add('large-text-mode');
        const toggle = document.getElementById('toggle-large-text');
        if (toggle) toggle.setAttribute('aria-pressed', 'true');
    }
    
    if (highContrastMode) {
        document.body.classList.add('high-contrast-mode');
        const toggle = document.getElementById('toggle-high-contrast');
        if (toggle) toggle.setAttribute('aria-pressed', 'true');
    }
}

// Focus management
function initializeFocusManagement() {
    // Skip to main content
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            e.preventDefault();
            const mainContent = document.getElementById('main-content');
            if (mainContent) {
                mainContent.setAttribute('tabindex', '-1');
                mainContent.focus();
                mainContent.removeAttribute('tabindex');
            }
        });
    }
}

// Home page initialization
function initializeHomePage() {
    // Add any home page specific functionality here
    console.log('Home page initialized');
}

// Exercises page initialization
function initializeExercisesPage() {
    initializeTabs();
    initializePDFDownload();
}

function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

function initializePDFDownload() {
    const downloadBtn = document.getElementById('download-schedule');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            // Simulate PDF download
            const link = document.createElement('a');
            link.href = 'data:text/plain;charset=utf-8,Jadwal Latihan SahabatStroke\n\nLatihan Pagi:\n- Latihan genggam tangan\n- Latihan koordinasi jari\n\nLatihan Siang:\n- Latihan angkat kaki\n- Latihan keseimbangan\n\nLatihan Sore:\n- Latihan bicara\n- Latihan berjalan';
            link.download = 'jadwal-latihan-sahabatstroke.txt';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Show success message
            showNotification('Jadwal latihan berhasil diunduh!', 'success');
        });
    }
}

// Education page initialization
function initializeEducationPage() {
    initializeArticles();
}

function initializeArticles() {
    // Articles data
    const articles = {
        'stroke-basics': {
            title: 'Apa itu Stroke?',
            content: `
                <h4>Pengertian Stroke</h4>
                <p>Stroke adalah kondisi medis serius yang terjadi ketika aliran darah ke bagian otak terganggu atau terhenti. Hal ini menyebabkan sel-sel otak tidak mendapat oksigen dan nutrisi yang dibutuhkan, sehingga dapat menyebabkan kerusakan otak.</p>
                
                <h4>Jenis-jenis Stroke</h4>
                <ul>
                    <li><strong>Stroke Iskemik (85% kasus):</strong> Disebabkan oleh penyumbatan pembuluh darah otak</li>
                    <li><strong>Stroke Hemoragik (15% kasus):</strong> Disebabkan oleh pecahnya pembuluh darah otak</li>
                </ul>
                
                <h4>Penyebab Utama</h4>
                <ul>
                    <li>Tekanan darah tinggi (hipertensi)</li>
                    <li>Diabetes mellitus</li>
                    <li>Kolesterol tinggi</li>
                    <li>Merokok dan konsumsi alkohol berlebihan</li>
                    <li>Kurang olahraga dan obesitas</li>
                    <li>Stres berkepanjangan</li>
                </ul>
                
                <h4>Dampak Stroke</h4>
                <p>Stroke dapat menyebabkan berbagai gangguan seperti kelumpuhan, gangguan bicara, gangguan memori, dan kesulitan dalam aktivitas sehari-hari. Namun dengan rehabilitasi yang tepat, banyak penderita stroke dapat pulih dan hidup mandiri.</p>
            `
        },
        'post-stroke-care': {
            title: 'Perawatan Pasca-Stroke',
            content: `
                <h4>Fase Perawatan Pasca-Stroke</h4>
                <p>Perawatan pasca-stroke terbagi menjadi beberapa fase yang saling berkesinambungan untuk mencapai pemulihan optimal.</p>
                
                <h4>Fase Akut (0-7 hari)</h4>
                <ul>
                    <li>Stabilisasi kondisi medis</li>
                    <li>Pencegahan komplikasi</li>
                    <li>Evaluasi kemampuan menelan</li>
                    <li>Mobilisasi dini yang aman</li>
                </ul>
                
                <h4>Fase Subakut (1-6 bulan)</h4>
                <ul>
                    <li>Rehabilitasi intensif dengan fisioterapis</li>
                    <li>Terapi okupasi untuk aktivitas harian</li>
                    <li>Terapi wicara jika diperlukan</li>
                    <li>Edukasi keluarga tentang perawatan</li>
                </ul>
                
                <h4>Fase Kronik (>6 bulan)</h4>
                <ul>
                    <li>Maintenance program untuk menjaga kemampuan</li>
                    <li>Adaptasi gaya hidup sehat</li>
                    <li>Pencegahan stroke berulang</li>
                    <li>Dukungan psikososial jangka panjang</li>
                </ul>
                
                <h4>Tips untuk Keluarga</h4>
                <ul>
                    <li>Bersabar dan memberikan dukungan emosional</li>
                    <li>Bantu latihan sehari-hari sesuai kemampuan</li>
                    <li>Jaga rutinitas dan konsistensi</li>
                    <li>Komunikasi dengan tim medis secara rutin</li>
                </ul>
            `
        },
        'nutrition': {
            title: 'Nutrisi & Gizi untuk Pasien Stroke',
            content: `
                <h4>Prinsip Dasar Nutrisi Pasca-Stroke</h4>
                <p>Nutrisi yang baik sangat penting untuk proses pemulihan stroke. Diet sehat dapat membantu penyembuhan otak, menjaga kesehatan jantung, dan mencegah stroke berulang.</p>
                
                <h4>Makanan yang Direkomendasikan</h4>
                <ul>
                    <li><strong>Buah dan Sayuran:</strong> Minimal 5 porsi per hari, kaya antioksidan</li>
                    <li><strong>Ikan:</strong> Salmon, tuna, sarden (2-3x seminggu)</li>
                    <li><strong>Biji-bijian Utuh:</strong> Beras merah, oat, quinoa</li>
                    <li><strong>Kacang-kacangan:</strong> Almond, walnut, kacang merah</li>
                    <li><strong>Minyak Sehat:</strong> Olive oil, alpukat</li>
                </ul>
                
                <h4>Makanan yang Perlu Dibatasi</h4>
                <ul>
                    <li>Garam (maksimal 1 sendok teh per hari)</li>
                    <li>Makanan olahan dan fast food</li>
                    <li>Gula tambahan dan minuman manis</li>
                    <li>Daging merah berlemak</li>
                    <li>Makanan tinggi kolesterol</li>
                </ul>
                
                <h4>Tips Makan untuk Pasien Stroke</h4>
                <ul>
                    <li>Makan dalam porsi kecil tapi sering</li>
                    <li>Pastikan tekstur makanan sesuai kemampuan menelan</li>
                    <li>Cukupi kebutuhan cairan (8-10 gelas per hari)</li>
                    <li>Konsumsi makanan pada suhu yang tepat</li>
                </ul>
                
                <h4>Contoh Menu Harian</h4>
                <p><strong>Sarapan:</strong> Oatmeal dengan buah pisang dan madu<br>
                <strong>Snack:</strong> Yogurt rendah lemak<br>
                <strong>Makan Siang:</strong> Nasi merah, ikan kukus, sayur bayam<br>
                <strong>Snack:</strong> Kacang almond<br>
                <strong>Makan Malam:</strong> Sup ayam dengan sayuran</p>
            `
        },
        'daily-activities': {
            title: 'Aktivitas Harian Mandiri',
            content: `
                <h4>Pentingnya Kemandirian dalam Aktivitas Harian</h4>
                <p>Kemampuan melakukan aktivitas harian secara mandiri adalah kunci utama untuk meningkatkan kualitas hidup pasien stroke. Latihan konsisten akan membantu membangun kembali kepercayaan diri dan kemandirian.</p>
                
                <h4>Strategi Berpakaian</h4>
                <ul>
                    <li>Pilih pakaian dengan kancing atau resleting depan</li>
                    <li>Gunakan pakaian berbahan stretchy</li>
                    <li>Pasang pakaian pada sisi yang lemah terlebih dulu</li>
                    <li>Gunakan alat bantu seperti kait kancing</li>
                    <li>Duduk saat berpakaian untuk keamanan</li>
                </ul>
                
                <h4>Tips Mandi dan Kebersihan</h4>
                <ul>
                    <li>Pasang pegangan di kamar mandi</li>
                    <li>Gunakan kursi mandi untuk keamanan</li>
                    <li>Siapkan semua perlengkapan sebelum mandi</li>
                    <li>Gunakan sabun cair yang mudah dipegang</li>
                    <li>Keringkan tubuh dengan handuk berbahan lembut</li>
                </ul>
                
                <h4>Strategi Makan Mandiri</h4>
                <ul>
                    <li>Gunakan peralatan makan dengan pegangan besar</li>
                    <li>Pilih piring dengan pinggiran tinggi</li>
                    <li>Potong makanan menjadi ukuran kecil</li>
                    <li>Gunakan sedotan untuk minum</li>
                    <li>Makan dalam posisi duduk tegak</li>
                </ul>
                
                <h4>Modifikasi Rumah untuk Keamanan</h4>
                <ul>
                    <li>Hilangkan karpet licin dan barang yang menghalangi jalan</li>
                    <li>Pasang lampu yang cukup terang</li>
                    <li>Gunakan toilet seat yang lebih tinggi</li>
                    <li>Tempatkan barang-barang penting dalam jangkauan</li>
                    <li>Pasang pegangan di tangga dan koridor</li>
                </ul>
                
                <h4>Prinsip "Start Low, Go Slow"</h4>
                <p>Mulai dengan aktivitas sederhana dan tingkatkan secara bertahap. Setiap kemajuan kecil adalah pencapaian yang patut dirayakan.</p>
            `
        },
        'mental-health': {
            title: 'Kesehatan Mental & Emosional',
            content: `
                <h4>Dampak Psikologis Stroke</h4>
                <p>Stroke tidak hanya mempengaruhi kondisi fisik, tetapi juga dapat berdampak signifikan pada kesehatan mental dan emosional. Depresi, kecemasan, dan perubahan mood adalah hal yang umum terjadi.</p>
                
                <h4>Tanda-tanda yang Perlu Diperhatikan</h4>
                <ul>
                    <li>Perasaan sedih berkepanjangan</li>
                    <li>Kehilangan minat pada aktivitas yang biasa disukai</li>
                    <li>Perubahan pola tidur dan nafsu makan</li>
                    <li>Perasaan putus asa atau tidak berguna</li>
                    <li>Kesulitan berkonsentrasi</li>
                    <li>Mudah marah atau tersinggung</li>
                </ul>
                
                <h4>Strategi Mengatasi Depresi</h4>
                <ul>
                    <li>Tetap aktif secara fisik sesuai kemampuan</li>
                    <li>Jaga rutinitas harian yang teratur</li>
                    <li>Bersosialisasi dengan keluarga dan teman</li>
                    <li>Lakukan hobi yang masih bisa dilakukan</li>
                    <li>Praktikkan teknik relaksasi seperti meditasi</li>
                    <li>Bicarakan perasaan dengan orang terdekat</li>
                </ul>
                
                <h4>Dukungan untuk Keluarga</h4>
                <ul>
                    <li>Berikan dukungan emosional tanpa menghakimi</li>
                    <li>Dengarkan dengan sabar dan empati</li>
                    <li>Bantu mencari bantuan profesional jika diperlukan</li>
                    <li>Jaga kesehatan mental keluarga juga</li>
                    <li>Bergabung dengan support group jika tersedia</li>
                </ul>
                
                <h4>Teknik Relaksasi Sederhana</h4>
                <ul>
                    <li><strong>Pernapasan Dalam:</strong> Tarik napas 4 detik, tahan 4 detik, hembuskan 6 detik</li>
                    <li><strong>Progressive Muscle Relaxation:</strong> Tegang dan rilekskan otot secara bertahap</li>
                    <li><strong>Mindfulness:</strong> Fokus pada saat ini tanpa menilai</li>
                    <li><strong>Visualisasi:</strong> Bayangkan tempat yang tenang dan damai</li>
                </ul>
                
                <h4>Kapan Mencari Bantuan Profesional</h4>
                <p>Jika gejala depresi atau kecemasan berlangsung lebih dari 2 minggu dan mengganggu aktivitas sehari-hari, segera konsultasikan dengan psikolog atau psikiater.</p>
            `
        },
        'complications': {
            title: 'Pencegahan Komplikasi',
            content: `
                <h4>Komplikasi yang Perlu Diwaspadai</h4>
                <p>Pasien stroke memiliki risiko mengalami berbagai komplikasi. Pengetahuan dan tindakan pencegahan yang tepat dapat mengurangi risiko ini secara signifikan.</p>
                
                <h4>Pencegahan Stroke Berulang</h4>
                <ul>
                    <li>Kontrol tekanan darah secara rutin (target <140/90 mmHg)</li>
                    <li>Kelola diabetes dengan baik (HbA1c <7%)</li>
                    <li>Jaga kadar kolesterol (LDL <100 mg/dL)</li>
                    <li>Berhenti merokok dan hindari asap rokok</li>
                    <li>Batasi konsumsi alkohol</li>
                    <li>Rutin minum obat sesuai resep dokter</li>
                </ul>
                
                <h4>Pencegahan Pneumonia</h4>
                <ul>
                    <li>Jaga kebersihan mulut dan gigi</li>
                    <li>Latihan batuk dan napas dalam</li>
                    <li>Mobilisasi dini sesuai kemampuan</li>
                    <li>Posisi makan yang benar (duduk tegak)</li>
                    <li>Vaksinasi pneumonia dan influenza</li>
                </ul>
                
                <h4>Pencegahan Luka Baring (Decubitus)</h4>
                <ul>
                    <li>Ubah posisi tidur setiap 2 jam</li>
                    <li>Gunakan kasur anti-dekubitus</li>
                    <li>Jaga kebersihan dan kelembaban kulit</li>
                    <li>Perhatikan area tulang yang menonjol</li>
                    <li>Nutrisi yang adequat untuk penyembuhan</li>
                </ul>
                
                <h4>Pencegahan Trombosis Vena Dalam (DVT)</h4>
                <ul>
                    <li>Gerakan kaki secara teratur</li>
                    <li>Gunakan stocking kompresi jika direkomendasikan</li>
                    <li>Cukupi kebutuhan cairan</li>
                    <li>Mobilisasi sedini mungkin</li>
                    <li>Obat pengencer darah sesuai resep</li>
                </ul>
                
                <h4>Pencegahan Kontraktur Sendi</h4>
                <ul>
                    <li>Range of motion exercises rutin</li>
                    <li>Posisioning yang benar saat tidur</li>
                    <li>Gunakan splint jika diperlukan</li>
                    <li>Fisioterapi teratur</li>
                    <li>Hindari posisi yang sama terlalu lama</li>
                </ul>
                
                <h4>Tanda Bahaya yang Memerlukan Perhatian Medis</h4>
                <ul>
                    <li>Demam tinggi atau menggigil</li>
                    <li>Kesulitan bernapas atau nyeri dada</li>
                    <li>Pembengkakan atau kemerahan pada kaki</li>
                    <li>Luka yang tidak sembuh-sembuh</li>
                    <li>Perubahan kesadaran mendadak</li>
                </ul>
            `
        }
    };

    window.showArticle = function(articleId) {
        const article = articles[articleId];
        if (article) {
            const modal = document.getElementById('article-modal');
            const modalTitle = document.getElementById('modal-title');
            const modalContent = document.getElementById('modal-content-text');
            
            modalTitle.textContent = article.title;
            modalContent.innerHTML = article.content;
            
            modal.style.display = 'flex';
            modal.focus();
            
            // Setup TTS for modal
            const modalTTS = document.getElementById('modal-tts');
            const stopTTS = document.getElementById('stop-tts');
            
            modalTTS.onclick = () => readText(article.content.replace(/<[^>]*>/g, ''));
            stopTTS.onclick = () => stopReading();
        }
    };

    window.readArticle = function(articleId) {
        const article = articles[articleId];
        if (article) {
            const textToRead = article.title + '. ' + article.content.replace(/<[^>]*>/g, '');
            readText(textToRead);
        }
    };

    window.closeModal = function() {
        const modal = document.getElementById('article-modal');
        modal.style.display = 'none';
        stopReading();
    };

    // Close modal when clicking outside
    const modal = document.getElementById('article-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
}

// Text-to-Speech functions
function readText(text) {
    if (speechSynthesis) {
        // Stop any current speech
        speechSynthesis.cancel();
        
        currentSpeech = new SpeechSynthesisUtterance(text);
        currentSpeech.lang = 'id-ID';
        currentSpeech.rate = 0.8;
        currentSpeech.pitch = 1;
        
        // Show stop button
        const stopBtn = document.getElementById('stop-tts');
        if (stopBtn) {
            stopBtn.style.display = 'inline-flex';
        }
        
        currentSpeech.onend = function() {
            if (stopBtn) stopBtn.style.display = 'none';
        };
        
        currentSpeech.onerror = function() {
            if (stopBtn) stopBtn.style.display = 'none';
            showNotification('Terjadi kesalahan saat membacakan teks', 'error');
        };
        
        speechSynthesis.speak(currentSpeech);
    } else {
        showNotification('Fitur text-to-speech tidak didukung di browser ini', 'warning');
    }
}

function stopReading() {
    if (speechSynthesis) {
        speechSynthesis.cancel();
    }
    const stopBtn = document.getElementById('stop-tts');
    if (stopBtn) stopBtn.style.display = 'none';
}

// Schedule page initialization
function initializeSchedulePage() {
    setupScheduleDate();
    loadScheduleTasks();
    setupScheduleControls();
}

function setupScheduleDate() {
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const today = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        dateElement.textContent = today.toLocaleDateString('id-ID', options);
    }
}

function loadScheduleTasks() {
    const defaultTasks = {
        morning: [
            { id: 'morning-1', text: 'Latihan pernapasan dan peregangan ringan', completed: false },
            { id: 'morning-2', text: 'Minum obat pagi sesuai resep dokter', completed: false },
            { id: 'morning-3', text: 'Latihan genggam dan buka tangan (10 repetisi)', completed: false },
            { id: 'morning-4', text: 'Sarapan dengan menu bergizi seimbang', completed: false }
        ],
        afternoon: [
            { id: 'afternoon-1', text: 'Latihan koordinasi jari (15 menit)', completed: false },
            { id: 'afternoon-2', text: 'Fisioterapi atau latihan dengan terapis', completed: false },
            { id: 'afternoon-3', text: 'Latihan berjalan di dalam ruangan', completed: false },
            { id: 'afternoon-4', text: 'Makan siang dan istirahat', completed: false }
        ],
        evening: [
            { id: 'evening-1', text: 'Latihan bicara dan artikulasi', completed: false },
            { id: 'evening-2', text: 'Aktivitas rekreasi (membaca, menonton TV)', completed: false },
            { id: 'evening-3', text: 'Minum obat malam sesuai resep', completed: false },
            { id: 'evening-4', text: 'Persiapan tidur dan relaksasi', completed: false }
        ]
    };

    // Load from localStorage or use default
    let savedTasks = localStorage.getItem('schedule-tasks');
    const tasks = savedTasks ? JSON.parse(savedTasks) : defaultTasks;

    // Check if it's a new day, reset completed status
    const lastDate = localStorage.getItem('schedule-last-date');
    const today = new Date().toDateString();
    
    if (lastDate !== today) {
        // Reset all completed status
        Object.keys(tasks).forEach(timeSlot => {
            tasks[timeSlot].forEach(task => {
                task.completed = false;
            });
        });
        localStorage.setItem('schedule-last-date', today);
    }

    // Render tasks
    renderTasks('morning-tasks', tasks.morning);
    renderTasks('afternoon-tasks', tasks.afternoon);
    renderTasks('evening-tasks', tasks.evening);

    // Update progress
    updateProgress(tasks);
    
    // Save tasks
    localStorage.setItem('schedule-tasks', JSON.stringify(tasks));
}

function renderTasks(containerId, tasks) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = '';
        
        tasks.forEach(task => {
            const taskElement = createTaskElement(task);
            container.appendChild(taskElement);
        });
    }
}

function createTaskElement(task) {
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task-item';
    
    taskDiv.innerHTML = `
        <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
             tabindex="0" 
             role="checkbox" 
             aria-checked="${task.completed}"
             data-task-id="${task.id}">
            ${task.completed ? '✓' : ''}
        </div>
        <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
    `;
    
    const checkbox = taskDiv.querySelector('.task-checkbox');
    checkbox.addEventListener('click', () => toggleTask(task.id));
    checkbox.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTask(task.id);
        }
    });
    
    return taskDiv;
}

function toggleTask(taskId) {
    let tasks = JSON.parse(localStorage.getItem('schedule-tasks'));
    let taskFound = false;
    
    // Find and toggle the task
    Object.keys(tasks).forEach(timeSlot => {
        tasks[timeSlot].forEach(task => {
            if (task.id === taskId) {
                task.completed = !task.completed;
                taskFound = true;
            }
        });
    });
    
    if (taskFound) {
        // Save updated tasks
        localStorage.setItem('schedule-tasks', JSON.stringify(tasks));
        
        // Re-render tasks
        renderTasks('morning-tasks', tasks.morning);
        renderTasks('afternoon-tasks', tasks.afternoon);
        renderTasks('evening-tasks', tasks.evening);
        
        // Update progress
        updateProgress(tasks);
        
        // Show feedback
        const task = findTaskById(tasks, taskId);
        if (task) {
            const message = task.completed ? 'Tugas berhasil diselesaikan!' : 'Tugas dibatalkan';
            showNotification(message, 'success');
        }
    }
}

function findTaskById(tasks, taskId) {
    for (const timeSlot of Object.keys(tasks)) {
        for (const task of tasks[timeSlot]) {
            if (task.id === taskId) {
                return task;
            }
        }
    }
    return null;
}

function updateProgress(tasks) {
    const totalTasks = Object.keys(tasks).reduce((sum, timeSlot) => sum + tasks[timeSlot].length, 0);
    const completedTasks = Object.keys(tasks).reduce((sum, timeSlot) => {
        return sum + tasks[timeSlot].filter(task => task.completed).length;
    }, 0);
    
    const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    // Update progress bar
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    
    if (progressFill) {
        progressFill.style.width = progressPercent + '%';
    }
    
    if (progressText) {
        progressText.textContent = `${completedTasks} dari ${totalTasks} tugas selesai (${progressPercent}%)`;
    }
    
    // Show celebration for 100% completion
    if (progressPercent === 100) {
        setTimeout(() => {
            showNotification('🎉 Selamat! Anda telah menyelesaikan semua tugas hari ini!', 'success');
        }, 500);
    }
}

function setupScheduleControls() {
    const resetBtn = document.getElementById('reset-schedule');
    const customizeBtn = document.getElementById('customize-schedule');
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetSchedule);
    }
    
    if (customizeBtn) {
        customizeBtn.addEventListener('click', showCustomizeModal);
    }
}

function resetSchedule() {
    if (confirm('Apakah Anda yakin ingin mereset semua checklist hari ini?')) {
        let tasks = JSON.parse(localStorage.getItem('schedule-tasks'));
        
        // Reset all completed status
        Object.keys(tasks).forEach(timeSlot => {
            tasks[timeSlot].forEach(task => {
                task.completed = false;
            });
        });
        
        // Save and re-render
        localStorage.setItem('schedule-tasks', JSON.stringify(tasks));
        loadScheduleTasks();
        
        showNotification('Checklist berhasil direset', 'success');
    }
}

function showCustomizeModal() {
    // Implementation for customize modal would go here
    showNotification('Fitur kustomisasi jadwal akan segera tersedia', 'info');
}

window.closeCustomizeModal = function() {
    const modal = document.getElementById('customize-modal');
    if (modal) {
        modal.style.display = 'none';
    }
};

// Emergency page initialization
function initializeEmergencyPage() {
    // Add any emergency page specific functionality
    const emergencyButtons = document.querySelectorAll('.emergency-call-btn');
    emergencyButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Analytics or logging could be added here
            console.log('Emergency call button clicked');
        });
    });
}

function showEmergencyInfo() {
    const modal = document.getElementById('emergency-info-modal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeEmergencyInfo() {
    const modal = document.getElementById('emergency-info-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Monitoring page initialization
function initializeMonitoringPage() {
    setupMonitoringDate();
    initializeActivityForm();
    loadMonitoringData();
    setupExportControls();
    initializeChart();
}

function setupMonitoringDate() {
    const dateElement = document.getElementById('monitoring-date');
    if (dateElement) {
        const today = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        dateElement.textContent = today.toLocaleDateString('id-ID', options);
    }
}

function initializeActivityForm() {
    const form = document.getElementById('activity-form');
    const clearBtn = document.getElementById('clear-form');
    
    if (form) {
        form.addEventListener('submit', saveActivityData);
    }
    
    if (clearBtn) {
        clearBtn.addEventListener('click', clearActivityForm);
    }
    
    // Load today's data if exists
    loadTodayActivity();
}

function loadTodayActivity() {
    const today = new Date().toDateString();
    const monitoringData = JSON.parse(localStorage.getItem('monitoring-data') || '{}');
    
    if (monitoringData[today]) {
        const todayData = monitoringData[today];
        
        // Fill form with saved data
        Object.keys(todayData).forEach(activity => {
            const radio = document.querySelector(`input[name="${activity}"][value="${todayData[activity]}"]`);
            if (radio) {
                radio.checked = true;
            }
        });
    }
}

function saveActivityData(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const activities = ['walking', 'hands', 'eating', 'dressing', 'hygiene'];
    const today = new Date().toDateString();
    
    const todayActivities = {};
    let hasData = false;
    
    activities.forEach(activity => {
        const value = formData.get(activity);
        if (value) {
            todayActivities[activity] = value;
            hasData = true;
        }
    });
    
    if (!hasData) {
        showNotification('Mohon isi setidaknya satu aktivitas', 'warning');
        return;
    }
    
    // Save to localStorage
    let monitoringData = JSON.parse(localStorage.getItem('monitoring-data') || '{}');
    monitoringData[today] = todayActivities;
    localStorage.setItem('monitoring-data', JSON.stringify(monitoringData));
    
    // Update displays
    updateMonitoringStats();
    updateChart();
    generateWeeklySummary();
    updateAchievements();
    
    showNotification('Data aktivitas berhasil disimpan!', 'success');
}

function clearActivityForm() {
    const form = document.getElementById('activity-form');
    if (form && confirm('Apakah Anda yakin ingin menghapus form ini?')) {
        form.reset();
    }
}

function loadMonitoringData() {
    updateMonitoringStats();
    generateWeeklySummary();
    updateAchievements();
}

function updateMonitoringStats() {
    const monitoringData = JSON.parse(localStorage.getItem('monitoring-data') || '{}');
    const last7Days = getLast7Days();
    
    // Calculate independence rate
    let totalActivities = 0;
    let independentActivities = 0;
    
    last7Days.forEach(date => {
        const dateStr = date.toDateString();
        if (monitoringData[dateStr]) {
            const dayData = monitoringData[dateStr];
            Object.values(dayData).forEach(status => {
                totalActivities++;
                if (status === 'mandiri') {
                    independentActivities++;
                }
            });
        }
    });
    
    const independenceRate = totalActivities > 0 ? Math.round((independentActivities / totalActivities) * 100) : 0;
    
    // Calculate activity streak
    const streak = calculateActivityStreak(monitoringData);
    
    // Calculate total weekly activities
    const weeklyActivities = Object.keys(monitoringData)
        .filter(date => {
            const activityDate = new Date(date);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return activityDate >= weekAgo;
        })
        .reduce((sum, date) => sum + Object.keys(monitoringData[date]).length, 0);
    
    // Update UI
    document.getElementById('independence-rate').textContent = independenceRate + '%';
    document.getElementById('activity-streak').textContent = streak;
    document.getElementById('total-activities').textContent = weeklyActivities;
}

function calculateActivityStreak(monitoringData) {
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 30; i++) { // Check last 30 days
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toDateString();
        
        if (monitoringData[dateStr] && Object.keys(monitoringData[dateStr]).length > 0) {
            streak++;
        } else {
            break;
        }
    }
    
    return streak;
}

function getLast7Days() {
    const days = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push(date);
    }
    return days.reverse();
}

function initializeChart() {
    const ctx = document.getElementById('independenceChart');
    if (ctx) {
        updateChart();
    }
}

function updateChart() {
    const ctx = document.getElementById('independenceChart');
    if (!ctx) return;
    
    const monitoringData = JSON.parse(localStorage.getItem('monitoring-data') || '{}');
    const last7Days = getLast7Days();
    
    const labels = last7Days.map(date => {
        return date.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric' });
    });
    
    const independenceData = last7Days.map(date => {
        const dateStr = date.toDateString();
        if (monitoringData[dateStr]) {
            const dayData = monitoringData[dateStr];
            const activities = Object.values(dayData);
            const independentCount = activities.filter(status => status === 'mandiri').length;
            return activities.length > 0 ? Math.round((independentCount / activities.length) * 100) : 0;
        }
        return 0;
    });
    
    const assistedData = last7Days.map(date => {
        const dateStr = date.toDateString();
        if (monitoringData[dateStr]) {
            const dayData = monitoringData[dateStr];
            const activities = Object.values(dayData);
            const assistedCount = activities.filter(status => status === 'dibantu').length;
            return activities.length > 0 ? Math.round((assistedCount / activities.length) * 100) : 0;
        }
        return 0;
    });
    
    // Destroy existing chart if exists
    if (independenceChart) {
        independenceChart.destroy();
    }
    
    independenceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Mandiri (%)',
                data: independenceData,
                borderColor: '#16a34a',
                backgroundColor: 'rgba(22, 163, 74, 0.1)',
                tension: 0.3,
                fill: true
            }, {
                label: 'Dibantu (%)',
                data: assistedData,
                borderColor: '#f97316',
                backgroundColor: 'rgba(249, 115, 22, 0.1)',
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Perkembangan Kemandirian 7 Hari Terakhir'
                },
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

function generateWeeklySummary() {
    const monitoringData = JSON.parse(localStorage.getItem('monitoring-data') || '{}');
    const last7Days = getLast7Days();
    const summaryContainer = document.getElementById('weekly-summary-content');
    
    if (!summaryContainer) return;
    
    let totalActivities = 0;
    let independentActivities = 0;
    let assistedActivities = 0;
    let notDoneActivities = 0;
    
    last7Days.forEach(date => {
        const dateStr = date.toDateString();
        if (monitoringData[dateStr]) {
            const dayData = monitoringData[dateStr];
            Object.values(dayData).forEach(status => {
                totalActivities++;
                switch(status) {
                    case 'mandiri':
                        independentActivities++;
                        break;
                    case 'dibantu':
                        assistedActivities++;
                        break;
                    case 'tidak':
                        notDoneActivities++;
                        break;
                }
            });
        }
    });
    
    const independenceRate = totalActivities > 0 ? Math.round((independentActivities / totalActivities) * 100) : 0;
    
    let summaryText = '';
    
    if (totalActivities === 0) {
        summaryText = 'Belum ada data aktivitas yang tercatat minggu ini. Mulai catat aktivitas harian Anda untuk melihat perkembangan kemandirian.';
    } else {
        summaryText = `
            <p><strong>Ringkasan Aktivitas 7 Hari Terakhir:</strong></p>
            <ul>
                <li>Total aktivitas tercatat: <strong>${totalActivities}</strong></li>
                <li>Aktivitas mandiri: <strong>${independentActivities} (${independenceRate}%)</strong></li>
                <li>Aktivitas dengan bantuan: <strong>${assistedActivities}</strong></li>
                <li>Aktivitas tidak dilakukan: <strong>${notDoneActivities}</strong></li>
            </ul>
        `;
        
        if (independenceRate >= 80) {
            summaryText += '<p class="achievement-note">🎉 <strong>Luar biasa!</strong> Tingkat kemandirian Anda sangat baik (≥80%). Teruskan pola aktivitas yang positif ini!</p>';
        } else if (independenceRate >= 60) {
            summaryText += '<p class="progress-note">💪 <strong>Bagus!</strong> Anda menunjukkan perkembangan yang baik. Terus tingkatkan kemandirian sedikit demi sedikit.</p>';
        } else {
            summaryText += '<p class="encouragement-note">🌟 <strong>Tetap semangat!</strong> Setiap langkah kecil adalah kemajuan. Fokus pada satu aktivitas yang ingin Anda tingkatkan.</p>';
        }
    }
    
    summaryContainer.innerHTML = summaryText;
}

function updateAchievements() {
    const monitoringData = JSON.parse(localStorage.getItem('monitoring-data') || '{}');
    const badgesContainer = document.getElementById('badges-container');
    
    if (!badgesContainer) return;
    
    const badges = [];
    
    // Calculate streak
    const streak = calculateActivityStreak(monitoringData);
    
    // Achievement badges based on different criteria
    if (streak >= 7) {
        badges.push({
            icon: '🔥',
            title: 'Konsisten 7 Hari',
            description: 'Aktif mencatat selama 7 hari berturut-turut'
        });
    }
    
    if (streak >= 14) {
        badges.push({
            icon: '⭐',
            title: 'Bintang Konsistensi',
            description: 'Aktif mencatat selama 2 minggu berturut-turut'
        });
    }
    
    if (streak >= 30) {
        badges.push({
            icon: '👑',
            title: 'Raja Konsistensi',
            description: 'Aktif mencatat selama 1 bulan penuh'
        });
    }
    
    // Calculate this week's independence rate
    const last7Days = getLast7Days();
    let weeklyIndependent = 0;
    let weeklyTotal = 0;
    
    last7Days.forEach(date => {
        const dateStr = date.toDateString();
        if (monitoringData[dateStr]) {
            const dayData = monitoringData[dateStr];
            Object.values(dayData).forEach(status => {
                weeklyTotal++;
                if (status === 'mandiri') {
                    weeklyIndependent++;
                }
            });
        }
    });
    
    const weeklyRate = weeklyTotal > 0 ? Math.round((weeklyIndependent / weeklyTotal) * 100) : 0;
    
    if (weeklyRate >= 80) {
        badges.push({
            icon: '🏆',
            title: 'Mandiri Hebat',
            description: 'Tingkat kemandirian ≥80% minggu ini'
        });
    }
    
    if (weeklyRate >= 60) {
        badges.push({
            icon: '💪',
            title: 'Berkembang Pesat',
            description: 'Tingkat kemandirian ≥60% minggu ini'
        });
    }
    
    // First time achievement
    const totalDays = Object.keys(monitoringData).length;
    if (totalDays === 1) {
        badges.push({
            icon: '🌟',
            title: 'Langkah Pertama',
            description: 'Mulai mencatat aktivitas harian'
        });
    }
    
    // Display badges
    if (badges.length === 0) {
        badgesContainer.innerHTML = '<p>Mulai catat aktivitas untuk mendapatkan pencapaian pertama!</p>';
    } else {
        badgesContainer.innerHTML = badges.map(badge => `
            <div class="badge">
                <div class="badge-icon">${badge.icon}</div>
                <div class="badge-title">${badge.title}</div>
                <div class="badge-description">${badge.description}</div>
            </div>
        `).join('');
    }
}

function setupExportControls() {
    const exportBtn = document.getElementById('export-pdf');
    const startDateInput = document.getElementById('start-date');
    const endDateInput = document.getElementById('end-date');
    
    // Set default date range (last 7 days)
    if (startDateInput && endDateInput) {
        const today = new Date();
        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);
        
        endDateInput.value = today.toISOString().split('T')[0];
        startDateInput.value = weekAgo.toISOString().split('T')[0];
    }
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportToPDF);
    }
}

function exportToPDF() {
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;
    
    if (!startDate || !endDate) {
        showNotification('Mohon pilih rentang tanggal', 'warning');
        return;
    }
    
    const monitoringData = JSON.parse(localStorage.getItem('monitoring-data') || '{}');
    
    // Filter data by date range
    const filteredData = {};
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    Object.keys(monitoringData).forEach(dateStr => {
        const date = new Date(dateStr);
        if (date >= start && date <= end) {
            filteredData[dateStr] = monitoringData[dateStr];
        }
    });
    
    // Generate report text
    let reportText = `Laporan Monitoring Aktivitas SahabatStroke\n`;
    reportText += `Periode: ${startDate} sampai ${endDate}\n`;
    reportText += `Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}\n\n`;
    
    if (Object.keys(filteredData).length === 0) {
        reportText += 'Tidak ada data aktivitas dalam rentang tanggal yang dipilih.\n';
    } else {
        let totalActivities = 0;
        let independentCount = 0;
        
        reportText += 'Detail Aktivitas Harian:\n';
        reportText += '================================\n\n';
        
        Object.keys(filteredData).sort().forEach(dateStr => {
            const date = new Date(dateStr);
            reportText += `${date.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}:\n`;
            
            const activities = {
                'walking': 'Jalan Kaki',
                'hands': 'Latihan Tangan', 
                'eating': 'Makan',
                'dressing': 'Berpakaian',
                'hygiene': 'Kebersihan Diri'
            };
            
            Object.keys(filteredData[dateStr]).forEach(activity => {
                const status = filteredData[dateStr][activity];
                const statusText = {
                    'mandiri': 'Mandiri',
                    'dibantu': 'Dibantu Keluarga',
                    'tidak': 'Tidak Dilakukan'
                };
                
                reportText += `  - ${activities[activity]}: ${statusText[status]}\n`;
                totalActivities++;
                if (status === 'mandiri') independentCount++;
            });
            reportText += '\n';
        });
        
        const independenceRate = totalActivities > 0 ? Math.round((independentCount / totalActivities) * 100) : 0;
        
        reportText += 'Ringkasan:\n';
        reportText += '================================\n';
        reportText += `Total Aktivitas: ${totalActivities}\n`;
        reportText += `Aktivitas Mandiri: ${independentCount} (${independenceRate}%)\n`;
        reportText += `Aktivitas Dibantu: ${totalActivities - independentCount}\n`;
    }
    
    reportText += '\n\nCatatan:\n';
    reportText += 'Laporan ini dibuat untuk membantu memantau perkembangan kemandirian.\n';
    reportText += 'Konsultasikan hasil ini dengan dokter atau terapis untuk evaluasi lebih lanjut.\n';
    
    // Create and download file
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan-monitoring-${startDate}-${endDate}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showNotification('Laporan berhasil diunduh!', 'success');
}

// Service Worker initialization
function initializeServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            navigator.serviceWorker.register('/service-worker.js')
                .then(function(registration) {
                    console.log('ServiceWorker registration successful');
                })
                .catch(function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        padding: 16px 24px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        max-width: 300px;
        word-wrap: break-word;
        transition: all 0.3s ease;
        transform: translateX(400px);
    `;
    
    // Set background color based on type
    const colors = {
        success: '#16a34a',
        error: '#dc2626',
        warning: '#d97706',
        info: '#2563eb'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Global error handling
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showNotification('Terjadi kesalahan. Silakan refresh halaman.', 'error');
});

// Global click handler for closing modals
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        const modal = e.target;
        modal.style.display = 'none';
        
        // Stop any ongoing speech
        if (speechSynthesis) {
            speechSynthesis.cancel();
        }
    }
});

// Keyboard navigation for modals
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal[style*="flex"]');
        if (openModal) {
            openModal.style.display = 'none';
            if (speechSynthesis) {
                speechSynthesis.cancel();
            }
        }
    }
});

// Prevent zoom on double tap (mobile)
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Handle online/offline status
window.addEventListener('online', function() {
    showNotification('Koneksi internet tersambung kembali', 'success');
});

window.addEventListener('offline', function() {
    showNotification('Koneksi internet terputus. Aplikasi tetap dapat digunakan offline.', 'warning');
});