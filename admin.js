import { blogArticles } from './data.js';

export function setupAdmin() {
    const trigger = document.getElementById('admin-login-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
        e.preventDefault();
        renderAdminLogin();
    });
}

function renderAdminLogin() {
    const modal = document.getElementById('modal-overlay');
    const body = document.getElementById('modal-body');
    
    body.innerHTML = `
        <div class="max-w-md mx-auto py-16 px-8">
            <div class="text-center mb-8">
                <div class="w-16 h-16 bg-[#1B263B] text-[#C5A021] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i data-lucide="lock" class="w-8 h-8"></i>
                </div>
                <h2 class="text-2xl font-serif text-[#1B263B]">Staff Administration</h2>
                <p class="text-slate-500 text-sm mt-2">Authorized Access Only</p>
            </div>
            <div class="space-y-4">
                <input type="password" id="admin-pass" placeholder="Security Passcode" class="w-full p-4 border border-slate-200 focus:border-[#C5A021] outline-none">
                <button id="auth-admin-btn" class="w-full bg-[#1B263B] text-white py-4 font-bold hover:bg-[#C5A021] transition-all tracking-widest">LOG IN</button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    lucide.createIcons();

    document.getElementById('auth-admin-btn').addEventListener('click', () => {
        const pass = document.getElementById('admin-pass').value;
        if (pass === 'admin123') { // Simple simulation
            renderAdminDashboard();
        } else {
            alert('Invalid Passcode');
        }
    });
}

function renderAdminDashboard() {
    const body = document.getElementById('modal-body');
    const consultations = JSON.parse(localStorage.getItem('admin_consultations') || '[]');
    
    body.innerHTML = `
        <div class="p-8 md:p-12">
            <div class="flex justify-between items-center mb-10 border-b pb-6">
                <div>
                    <h2 class="text-3xl font-serif text-[#1B263B]">Admin Command Center</h2>
                    <p class="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Advocate Prateek Jain • Bengaluru Office</p>
                </div>
                <button onclick="location.reload()" class="text-red-500 text-xs font-bold border border-red-100 px-4 py-2 hover:bg-red-50">LOGOUT</button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                <div class="bg-slate-50 p-6 border-l-4 border-[#1B263B]">
                    <p class="text-xs text-slate-400 font-bold mb-1">NEW REQUESTS</p>
                    <h3 class="text-2xl font-bold text-[#1B263B]">${consultations.length}</h3>
                </div>
                <div class="bg-slate-50 p-6 border-l-4 border-[#C5A021]">
                    <p class="text-xs text-slate-400 font-bold mb-1">TOTAL ARTICLES</p>
                    <h3 class="text-2xl font-bold text-[#1B263B]">${blogArticles.length}</h3>
                </div>
                <div class="bg-slate-50 p-6 border-l-4 border-green-500">
                    <p class="text-xs text-slate-400 font-bold mb-1">CLIENT RATING</p>
                    <h3 class="text-2xl font-bold text-[#1B263B]">5.0/5.0</h3>
                </div>
                <div class="bg-[#1B263B] p-6 text-white">
                    <p class="text-xs text-slate-400 font-bold mb-1">NEXT HEARING</p>
                    <h3 class="text-lg font-bold text-[#C5A021]">Apr 15, 2026</h3>
                </div>
            </div>

            <div class="space-y-12">
                <section>
                    <div class="flex justify-between items-center mb-6">
                        <h4 class="font-serif text-xl text-[#1B263B]">Consultation Requests</h4>
                        <span class="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 font-bold">SYNCED</span>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-slate-100 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                                    <th class="p-4 border">Client Name</th>
                                    <th class="p-4 border">Case Type</th>
                                    <th class="p-4 border">Contact</th>
                                    <th class="p-4 border">Date</th>
                                    <th class="p-4 border">Action</th>
                                </tr>
                            </thead>
                            <tbody class="text-sm">
                                ${consultations.length === 0 ? `
                                    <tr><td colspan="5" class="p-12 text-center text-slate-400 italic">No new requests pending.</td></tr>
                                ` : consultations.map((req, idx) => `
                                    <tr class="hover:bg-slate-50 transition-colors">
                                        <td class="p-4 border font-bold">${req.full_name}</td>
                                        <td class="p-4 border"><span class="px-2 py-1 bg-slate-200 text-[10px] rounded font-bold">${req.case_type}</span></td>
                                        <td class="p-4 border">${req.phone_number}</td>
                                        <td class="p-4 border">${req.date || 'TBD'}</td>
                                        <td class="p-4 border">
                                            <button class="text-[#C5A021] font-bold text-xs hover:underline">REPLY</button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section>
                    <div class="flex justify-between items-center mb-6">
                        <h4 class="font-serif text-xl text-[#1B263B]">Blog Content Manager</h4>
                        <button class="bg-[#C5A021] text-[#1B263B] px-4 py-2 text-xs font-bold">+ NEW ARTICLE</button>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        ${blogArticles.map(art => `
                            <div class="flex gap-4 p-4 border items-center">
                                <img src="${art.image}" class="w-16 h-16 object-cover grayscale">
                                <div class="flex-1">
                                    <p class="text-xs font-bold text-[#1B263B] line-clamp-1">${art.title}</p>
                                    <p class="text-[10px] text-slate-400 uppercase">${art.category}</p>
                                </div>
                                <div class="flex gap-2">
                                    <button class="p-2 text-slate-300 hover:text-[#1B263B]"><i data-lucide="edit-3" class="w-4 h-4"></i></button>
                                    <button class="p-2 text-slate-300 hover:text-red-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            </div>
        </div>
    `;
    lucide.createIcons();
}
