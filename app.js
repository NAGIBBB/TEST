// app.js

// 🚨 DATA DUMMY UTAMA
let userData = {
    namaLengkap: "Andika Pratama", email: "andika.pratama@mail.com", telepon: "+62 812-3456-7890",
    status: "Mahasiswa & Kontributor", lokasi: "Jakarta, Indonesia", bergabung: "Januari 2024",
    laporan: 47, isNotifEnabled: true
};
const allActivities = [
    { detail: 'Laporan #47 telah **Selesai**.', time: '2 hari yang lalu', color: 'text-orange-600', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944c6.756 0 10.895 5.21 11.95 9.074.88 3.01 1.042 6.326.49 9.387-1.11 3.55-4.48 5.75-8.15 5.75-3.67 0-7.04-2.2-8.15-5.75-1.04-3.56-.88-6.87-.49-9.387.95-3.864 4.094-9.074 11.95-9.074z"/>' },
    { detail: 'Kata sandi berhasil diubah.', time: '5 hari yang lalu', color: 'text-blue-600', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>' },
];

// --- FUNGSI LOCAL STORAGE & INIT ---

function initData() {
    const storedData = localStorage.getItem('userData');
    const storedActivities = localStorage.getItem('allActivities');
    
    // Muat data dari Local Storage jika ada
    if (storedData) userData = JSON.parse(storedData);
    if (storedActivities) allActivities.splice(0, allActivities.length, ...JSON.parse(storedActivities));
}

function saveData() {
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('allActivities', JSON.stringify(allActivities));
}

// --- FUNGSI INTERAKSI ---

// Digunakan di pengaturan.html untuk toggle form dinamis
function toggleView(targetId) {
    const views = document.querySelectorAll('[id^="view-"]');
    views.forEach(view => view.classList.add('hidden'));

    const target = document.getElementById(targetId);
    if (target) {
        target.classList.remove('hidden');
    }
}

// FUNGSI UPDATE DATA (Dummy & Minimalis)
function handleUpdate(key, inputId, labelText) {
    const newValue = document.getElementById(inputId).value.trim();
    if (newValue && newValue !== userData[key]) {
        userData[key] = newValue;
        allActivities.unshift({ detail: `${labelText} diubah.`, time: 'Baru saja', color: 'text-green-600', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292 4 4 0 010-5.292zm0 8a4 4 0 100 5.292 4 4 0 000-5.292z"/>' });
        saveData();
        alert(`Data ${labelText} berhasil diperbarui!`);
        updateUI();
    }
    toggleView('view-pengaturan-akun'); // Kembali ke halaman pengaturan
}

// FUNGSI BARU: GANTI KATA SANDI
function handleChangePassword() {
    const oldPassword = document.getElementById('old-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (!oldPassword || !newPassword || !confirmPassword) {
        alert("Semua kolom harus diisi!");
        return false;
    }
    if (newPassword !== confirmPassword) {
        alert("Kata sandi baru dan konfirmasi tidak cocok!");
        return false;
    }
    if (newPassword === oldPassword) {
        alert("Kata sandi baru harus berbeda dari kata sandi lama.");
        return false;
    }

    // Simulasi Berhasil
    allActivities.unshift({ detail: 'Kata sandi **berhasil** diubah.', time: 'Baru saja', color: 'text-blue-600', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>' });
    saveData();
    alert("Kata sandi Anda berhasil diubah!");
    
    // Redirect ke halaman pengaturan setelah berhasil
    window.location.href = 'pengaturan.html';
    
    return false; // Mencegah form submission default
}


// FUNGSI DYNAMIC RENDERING FORM
function renderEditForm(key, title, label, type = 'text', placeholder = '') {
    const container = document.getElementById('view-dynamic-edit');
    window.dynamicHandleSubmit = (key, inputId, labelText) => handleUpdate(key, inputId, labelText);

    container.innerHTML = `
        <div class="flex items-center mb-6">
            <button class="p-2 mr-4 text-gray-700 hover:bg-gray-200 rounded-full" onclick="toggleView('view-pengaturan-akun')">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <h1 class="text-xl font-semibold text-gray-800">${title}</h1>
        </div>
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <form onsubmit="event.preventDefault(); dynamicHandleSubmit('${key}', 'input-dynamic', '${label}')">
                <div class="mb-6">
                    <label for="input-dynamic" class="block text-sm font-medium text-gray-700 mb-1">${label}</label>
                    <input type="${type}" id="input-dynamic" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 outline-none transition duration-150 ease-in-out" 
                        placeholder="${placeholder || 'Masukkan ' + label.toLowerCase()}" 
                        value="${userData[key] || ''}">
                </div>
                <button type="submit" class="w-full bg-orange-600 text-white font-semibold py-2 rounded-lg hover:bg-orange-700 transition duration-200 ease-in-out">Simpan ${label}</button>
            </form>
        </div>
    `;
    toggleView('view-dynamic-edit');
}

// FUNGSI TOGGLE NOTIFIKASI
function handleToggle(key) {
    userData[key] = !userData[key];
    saveData();
    const statusText = userData[key] ? "diaktifkan" : "dinonaktifkan";
    alert(`Fitur Notifikasi berhasil ${statusText}.`);
    updateUI();
}

// FUNGSI UPDATE GLOBAL UI
function updateUI() {
    initData(); // Pastikan data terbaru dimuat

    // 1. Update data-bind elements
    document.querySelectorAll('[data-bind]').forEach(el => {
        const key = el.getAttribute('data-bind');
        if (userData[key] !== undefined) el.textContent = userData[key];
    });

    // 2. Update Status Toggle Notifikasi
    const notifStatusEl = document.getElementById('setting-notif-status');
    const notifToggleInput = document.getElementById('notif-toggle');

    if (notifStatusEl && notifToggleInput) {
        const isEnabled = userData.isNotifEnabled;
        notifStatusEl.textContent = isEnabled ? "Aktif" : "Nonaktif";
        notifStatusEl.classList.toggle('text-green-600', isEnabled);
        notifStatusEl.classList.toggle('text-red-500', !isEnabled);
        notifToggleInput.checked = isEnabled;
    }

    // 3. Tampilkan Aktivitas di Profil (Hanya di profile.html)
    const activitiesContainer = document.getElementById('all-activities-list');
    if (activitiesContainer) {
        activitiesContainer.innerHTML = allActivities.map(activity => `
            <div class="flex items-start p-3 border rounded-lg hover:bg-gray-50 transition duration-150">
                <svg class="w-5 h-5 ${activity.color} mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">${activity.icon}</svg>
                <div>
                    <p class="text-sm font-medium text-gray-800">${activity.detail}</p>
                    <p class="text-xs text-gray-500">${activity.time}</p>
                </div>
            </div>
        `).join('');
    }
}

// --- INIT LISTENER ---

document.addEventListener('DOMContentLoaded', () => {
    initData();
    updateUI();
    
    // Listener untuk Notifikasi
    const notifToggle = document.getElementById('notif-toggle');
    if(notifToggle) notifToggle.addEventListener('change', () => handleToggle('isNotifEnabled'));

    // Di pengaturan.html, tampilkan view utama pengaturan setelah dimuat
    if (document.getElementById('view-pengaturan-akun')) {
        // Karena kita sudah memisahkan edit profil dinamis dari form ganti sandi
        // Kita tidak perlu toggleView di pengaturan.html lagi.
        // Cukup pastikan updateUI berjalan.
    }
});