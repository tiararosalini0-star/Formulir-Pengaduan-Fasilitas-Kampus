// Data Akun Bawaan (Demo)
const defaultUsers = [
    { role: "mahasiswa", userId: "2602110045", userName: "Budi Santoso", email: "budi@kampus.ac.id", password: "123456" },
    { role: "dosen", userId: "DSN-901", userName: "Dr. Rina Wijaya, M.Kom", email: "rina@kampus.ac.id", password: "123456" },
    { role: "staff", userId: "STF-001", userName: "Hendra", email: "hendra@kampus.ac.id", password: "123456" }
];

// Data Pengaduan Bawaan
const initialComplaints = [
    {
        id: "LP-1001",
        nim: "2602110045",
        pelapor: "Budi Santoso",
        gedung: "Gedung B (Ruang Kelas Utama)",
        ruangan: "Ruang B-401",
        kategori: "AC / Pendingin Ruangan",
        urgensi: "Tinggi",
        deskripsi: "AC ruang kelas mati total dan mengeluarkan bunyi berdengung sejak pagi.",
        tanggal: "10 Des 2026, 08:15",
        status: "Diproses",
        catatanStaff: "Teknisi sedang mengecek unit outdoor AC."
    },
    {
        id: "LP-1002",
        nim: "2602110089",
        pelapor: "Siti Aminah",
        gedung: "Gedung C (Laboratorium Komputer)",
        ruangan: "Lab C-202",
        kategori: "Proyektor & Audio",
        urgensi: "Sedang",
        deskripsi: "Kabel HDMI proyektor longgar dan tampilan layar berkedip hijau.",
        tanggal: "09 Des 2026, 14:30",
        status: "Menunggu",
        catatanStaff: ""
    }
];

if (!localStorage.getItem("kampus_users")) {
    localStorage.setItem("kampus_users", JSON.stringify(defaultUsers));
}
if (!localStorage.getItem("kampus_complaints")) {
    localStorage.setItem("kampus_complaints", JSON.stringify(initialComplaints));
}

let currentUser = null;
let currentAuthMode = "signin";

// ==================== LOGIKA SIGN IN & SIGN UP ====================
function switchAuthMode(mode) {
    currentAuthMode = mode;
    const tabSignIn = document.getElementById("tab-signin");
    const tabSignUp = document.getElementById("tab-signup");
    const formSignIn = document.getElementById("signin-form");
    const formSignUp = document.getElementById("signup-form");

    if (mode === "signin") {
        tabSignIn.classList.add("active");
        tabSignUp.classList.remove("active");
        formSignIn.classList.remove("hidden");
        formSignUp.classList.add("hidden");
    } else {
        tabSignUp.classList.add("active");
        tabSignIn.classList.remove("active");
        formSignUp.classList.remove("hidden");
        formSignIn.classList.add("hidden");
    }
}

function selectRole(role) {
    document.getElementById("selected-role").value = role;
    
    const btnMhs = document.getElementById("btn-role-mahasiswa");
    const btnDosen = document.getElementById("btn-role-dosen");
    const btnStaff = document.getElementById("btn-role-staff");
    const signInLabel = document.getElementById("signin-id-label");
    const signInInput = document.getElementById("signin-id");
    const signUpLabel = document.getElementById("signup-id-label");
    const signUpInput = document.getElementById("signup-id");
    const hintText = document.getElementById("signin-hint");

    btnMhs.classList.remove("active");
    btnDosen.classList.remove("active");
    btnStaff.classList.remove("active");

    if (role === "mahasiswa") {
        btnMhs.classList.add("active");
        signInLabel.textContent = "NIM Mahasiswa";
        signInInput.placeholder = "Masukkan NIM Anda";
        signUpLabel.textContent = "NIM Mahasiswa";
        signUpInput.placeholder = "Contoh: 2602123456";
        hintText.innerHTML = `<i class="fa-solid fa-circle-info"></i> <span>Akun Demo Mahasiswa: NIM <b>2602110045</b> | Sandi: <b>123456</b> (atau daftar di tab Sign Up).</span>`;
    } else if (role === "dosen") {
        btnDosen.classList.add("active");
        signInLabel.textContent = "NIDN / Kode Dosen";
        signInInput.placeholder = "Masukkan NIDN / Kode Dosen";
        signUpLabel.textContent = "NIDN / Kode Dosen";
        signUpInput.placeholder = "Contoh: DSN-902";
        hintText.innerHTML = `<i class="fa-solid fa-circle-info"></i> <span>Akun Demo Dosen: Kode <b>DSN-901</b> | Sandi: <b>123456</b> (khusus akses pelaporan Lantai 9).</span>`;
    } else {
        btnStaff.classList.add("active");
        signInLabel.textContent = "NIP / ID Staff Penjaga";
        signInInput.placeholder = "Masukkan ID Staff Anda";
        signUpLabel.textContent = "NIP / ID Staff Penjaga";
        signUpInput.placeholder = "Contoh: STF-002";
        hintText.innerHTML = `<i class="fa-solid fa-circle-info"></i> <span>Akun Demo Staff: ID <b>STF-001</b> | Sandi: <b>123456</b> (atau daftar di tab Sign Up).</span>`;
    }
}

// Proses Sign Up
document.getElementById("signup-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const role = document.getElementById("selected-role").value;
    const userId = document.getElementById("signup-id").value.trim();
    const userName = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;

    const users = JSON.parse(localStorage.getItem("kampus_users")) || [];
    const exists = users.some(u => u.userId.toLowerCase() === userId.toLowerCase() && u.role === role);

    if (exists) {
        showToast("Gagal: ID / NIM sudah terdaftar untuk role ini!");
        return;
    }

    users.push({ role, userId, userName, email, password });
    localStorage.setItem("kampus_users", JSON.stringify(users));

    this.reset();
    switchAuthMode("signin");
    document.getElementById("signin-id").value = userId;
    showToast("Registrasi berhasil! Silakan Sign In menggunakan akun baru Anda.");
});

// Proses Sign In
document.getElementById("signin-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const role = document.getElementById("selected-role").value;
    const userId = document.getElementById("signin-id").value.trim();
    const password = document.getElementById("signin-password").value;

    const users = JSON.parse(localStorage.getItem("kampus_users")) || [];
    const foundUser = users.find(u => u.role === role && u.userId.toLowerCase() === userId.toLowerCase() && u.password === password);

    if (!foundUser) {
        showToast("ID/NIM, Role, atau Kata Sandi salah! Silakan cek kembali atau Sign Up.");
        return;
    }

    currentUser = foundUser;
    initDashboard();
});

function logout() {
    currentUser = null;
    document.getElementById("app-layout").classList.add("hidden");
    document.getElementById("auth-page").classList.remove("hidden");
    document.getElementById("signin-form").reset();
}

// ==================== DASHBOARD UTAMA ====================
function initDashboard() {
    document.getElementById("auth-page").classList.add("hidden");
    document.getElementById("app-layout").classList.remove("hidden");

    document.getElementById("display-user-name").textContent = currentUser.userName;

    const idPrefix = currentUser.role === "mahasiswa" ? "NIM: " : (currentUser.role === "dosen" ? "NIDN: " : "ID Staff: ");
    const roleLabel = currentUser.role === "mahasiswa" ? "MAHASISWA/I" : (currentUser.role === "dosen" ? "DOSEN (LT. 9)" : "STAFF");

    document.getElementById("display-user-id").textContent = idPrefix + currentUser.userId;
    document.getElementById("display-role-badge").textContent = roleLabel;

    const navContainer = document.getElementById("sidebar-nav");
    const selectGedung = document.getElementById("lokasi-gedung");
    const opsiLantai9 = selectGedung ? selectGedung.querySelector('option[value="Lantai 9 (Area Khusus Dosen)"]') : null;

    if (currentUser.role === "mahasiswa" || currentUser.role === "dosen") {
        if (opsiLantai9) {
            if (currentUser.role === "dosen") {
                opsiLantai9.disabled = false;
                selectGedung.value = "Lantai 9 (Area Khusus Dosen)";
            } else {
                opsiLantai9.disabled = true;
                if (selectGedung.value === "Lantai 9 (Area Khusus Dosen)") {
                    selectGedung.value = "";
                }
            }
        }

        navContainer.innerHTML = `
            <button class="nav-item active" onclick="switchMahasiswaTab('form', this)">
                <i class="fa-solid fa-pen-to-square"></i> Buat Pengaduan
            </button>
            <button class="nav-item" onclick="switchMahasiswaTab('riwayat', this)">
                <i class="fa-solid fa-clock-rotate-left"></i> Riwayat Laporan Saya
            </button>
        `;
        switchMahasiswaTab("form", navContainer.children[0]);
    } else {
        navContainer.innerHTML = `
            <button class="nav-item active">
                <i class="fa-solid fa-list-check"></i> Kelola Pengaduan
            </button>
        `;
        showSection("view-staff-dashboard");
        document.getElementById("page-title").textContent = "Dashboard Staff Penjaga Pengaduan";
        document.getElementById("page-subtitle").textContent = "Pantau, verifikasi, dan perbarui status perbaikan fasilitas kampus";
        renderStaffComplaints();
    }
}

function showSection(sectionId) {
    ["view-form-pengaduan", "view-riwayat-mahasiswa", "view-staff-dashboard"].forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });
    document.getElementById(sectionId).classList.remove("hidden");
}

function switchMahasiswaTab(tab, btnElement) {
    document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
    if (btnElement) btnElement.classList.add("active");

    if (tab === "form") {
        showSection("view-form-pengaduan");
        document.getElementById("page-title").textContent = "Formulir Pengaduan Fasilitas";
        document.getElementById("page-subtitle").textContent = "Laporkan kerusakan sarana & prasarana kampus dengan cepat";
    } else {
        showSection("view-riwayat-mahasiswa");
        document.getElementById("page-title").textContent = "Riwayat Laporan Saya";
        document.getElementById("page-subtitle").textContent = "Daftar pengaduan yang pernah Anda kirimkan";
        renderMahasiswaHistory();
    }
}

// ==================== FITUR MAHASISWA ====================
document.getElementById("complaint-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const complaints = JSON.parse(localStorage.getItem("kampus_complaints")) || [];
    const now = new Date();
    const tanggalStr = now.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }) + 
                       ", " + now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

    const newComplaint = {
        id: "LP-" + (1001 + complaints.length),
        nim: currentUser.userId,
        pelapor: currentUser.userName,
        gedung: document.getElementById("lokasi-gedung").value,
        ruangan: document.getElementById("nomor-ruangan").value,
        kategori: document.getElementById("kategori-fasilitas").value,
        urgensi: document.getElementById("tingkat-urgensi").value,
        deskripsi: document.getElementById("deskripsi-masalah").value,
        tanggal: tanggalStr,
        status: "Menunggu",
        catatanStaff: ""
    };

    complaints.unshift(newComplaint);
    localStorage.setItem("kampus_complaints", JSON.stringify(complaints));

    this.reset();
    if (currentUser.role === "dosen") {
        document.getElementById("lokasi-gedung").value = "Lantai 9 (Area Khusus Dosen)";
    }
    showToast("Pengaduan berhasil dikirim! Kode Laporan: " + newComplaint.id);

    const riwayatBtn = document.querySelectorAll(".nav-item")[1];
    switchMahasiswaTab("riwayat", riwayatBtn);
});

function renderMahasiswaHistory() {
    const complaints = JSON.parse(localStorage.getItem("kampus_complaints")) || [];
    const myComplaints = complaints.filter(c => c.nim === currentUser.userId);
    const container = document.getElementById("mahasiswa-list-container");

    if (myComplaints.length === 0) {
        container.innerHTML = `<p style="color: var(--text-muted); text-align:center; padding: 20px;">Belum ada laporan pengaduan yang Anda kirimkan.</p>`;
        return;
    }

    container.innerHTML = myComplaints.map(item => `
        <div class="complaint-item">
            <div>
                <div class="complaint-meta">
                    <span class="tag-loc"><i class="fa-solid fa-building"></i> ${item.gedung} - ${item.ruangan}</span>
                    <span class="tag-urgensi urgensi-${item.urgensi}">Urgensi: ${item.urgensi}</span>
                </div>
                <h4>[${item.id}] ${item.kategori}</h4>
                <p>${item.deskripsi}</p>
                <div class="complaint-footer-info">
                    Dikirim pada: ${item.tanggal}
                    ${item.catatanStaff ? `<br><strong style="color: var(--blue-main);">Catatan Staff:</strong> ${item.catatanStaff}` : ""}
                </div>
            </div>
            <div>
                <span class="status-badge status-${item.status}">${item.status}</span>
            </div>
        </div>
    `).join("");
}

// ==================== FITUR STAFF ====================
function renderStaffComplaints() {
    const complaints = JSON.parse(localStorage.getItem("kampus_complaints")) || [];
    const filter = document.getElementById("filter-status").value;

    document.getElementById("stat-total").textContent = complaints.length;
    document.getElementById("stat-proses").textContent = complaints.filter(c => c.status !== "Selesai").length;
    document.getElementById("stat-selesai").textContent = complaints.filter(c => c.status === "Selesai").length;

    const filtered = filter === "Semua" ? complaints : complaints.filter(c => c.status === filter);
    const container = document.getElementById("staff-list-container");

    if (filtered.length === 0) {
        container.innerHTML = `<p style="color: var(--text-muted); text-align:center; padding: 20px;">Tidak ada laporan pada kategori status ini.</p>`;
        return;
    }

    container.innerHTML = filtered.map(item => `
        <div class="complaint-item">
            <div>
                <div class="complaint-meta">
                    <span class="tag-loc"><i class="fa-solid fa-location-dot"></i> ${item.gedung} (${item.ruangan})</span>
                    <span class="tag-urgensi urgensi-${item.urgensi}">${item.urgensi}</span>
                </div>
                <h4>[${item.id}] ${item.kategori}</h4>
                <p>${item.deskripsi}</p>
                <div class="complaint-footer-info">
                    Pelapor: <b>${item.pelapor}</b> (${item.nim}) • ${item.tanggal}
                </div>
            </div>
            <div class="staff-actions">
                <span class="status-badge status-${item.status}">${item.status}</span>
                <select class="status-select-staff" onchange="updateComplaintStatus('${item.id}', this.value)">
                    <option value="Menunggu" ${item.status === "Menunggu" ? "selected" : ""}>Menunggu</option>
                    <option value="Diproses" ${item.status === "Diproses" ? "selected" : ""}>Diproses</option>
                    <option value="Selesai" ${item.status === "Selesai" ? "selected" : ""}>Selesai</option>
                </select>
            </div>
        </div>
    `).join("");
}

function updateComplaintStatus(id, newStatus) {
    const complaints = JSON.parse(localStorage.getItem("kampus_complaints")) || [];
    const idx = complaints.findIndex(c => c.id === id);
    if (idx !== -1) {
        complaints[idx].status = newStatus;
        if (newStatus === "Diproses") {
            complaints[idx].catatanStaff = "Laporan diterima dan sedang ditangani oleh tim teknis.";
        } else if (newStatus === "Selesai") {
            complaints[idx].catatanStaff = "Fasilitas telah selesai diperbaiki dan siap digunakan.";
        }
        localStorage.setItem("kampus_complaints", JSON.stringify(complaints));
        renderStaffComplaints();
        showToast(`Status laporan ${id} diperbarui menjadi "${newStatus}"`);
    }
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.remove("hidden");
    setTimeout(() => {
        toast.classList.add("hidden");
    }, 3200);
}
