import { clientPortals } from './data.js';

export function setupPortal() {
    const portalBtns = document.querySelectorAll('a[href="#portal"]');
    const modal = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('close-modal');

    portalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            renderPortalLogin();
            modal.classList.remove('hidden');
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
}

function renderPortalLogin() {
    const body = document.getElementById('modal-body');
    body.innerHTML = `
        <div class="max-w-md mx-auto py-12 px-6">
            <h2 class="text-3xl font-serif text-[#1B263B] mb-2">Secure Client Portal</h2>
            <p class="text-slate-500 mb-8 text-sm">Access your case documents and updates securely.</p>
            <div class="space-y-6">
                <div class="space-y-2">
                    <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest">Client ID</label>
                    <input type="text" id="portal-id" placeholder="PJ-2024-889" class="w-full p-4 border border-slate-200 outline-none focus:border-[#C5A021]">
                </div>
                <button id="login-portal-btn" class="w-full bg-[#1B263B] text-white py-4 font-bold hover:bg-[#C5A021] transition-all tracking-[0.2em]">
                    AUTHORIZE ACCESS
                </button>
                <div class="p-4 bg-slate-50 text-[10px] text-slate-400 leading-relaxed uppercase tracking-tighter">
                    Security: This portal uses 256-bit encryption. Do not share your Client ID.
                </div>
            </div>
        </div>
    `;

    document.getElementById('login-portal-btn').addEventListener('click', () => {
        const id = document.getElementById('portal-id').value;
        const client = clientPortals.find(c => c.id === id);
        if (client) {
            renderDashboard(client);
        } else {
            alert("Record not found. Use ID: PJ-2024-889");
        }
    });
}

function renderDashboard(client) {
    const body = document.getElementById('modal-body');
    body.innerHTML = `
        <div class="p-8 md:p-12">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 border-b pb-8">
                <div>
                    <span class="text-[#C5A021] text-xs font-bold uppercase tracking-widest">Client Profile</span>
                    <h2 class="text-3xl font-serif text-[#1B263B] mt-1">${client.name}</h2>
                </div>
                <div class="flex gap-4">
                    <div class="text-right">
                        <p class="text-[10px] text-slate-400 uppercase">Case Status</p>
                        <span class="inline-block px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold mt-1 uppercase">${client.cases[0].status}</span>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <!-- Case Summary -->
                <div class="lg:col-span-2 space-y-8">
                    <section>
                        <h3 class="font-bold text-[#1B263B] mb-4 flex items-center gap-2">
                            <i data-lucide="activity" class="w-4 h-4 text-[#C5A021]"></i> 
                            ACTIVE CASE TRACKING
                        </h3>
                        <div class="bg-slate-50 border p-6">
                            <h4 class="font-serif text-xl mb-2">${client.cases[0].title}</h4>
                            <p class="text-sm text-slate-500 mb-6">${client.cases[0].court}</p>
                            
                            <div class="space-y-4">
                                <p class="text-xs font-bold text-slate-400 uppercase border-b pb-2">Recent Filings & Bench Updates</p>
                                ${client.cases[0].updates.map(u => `
                                    <div class="flex gap-4">
                                        <div class="w-1 bg-[#C5A021]"></div>
                                        <p class="text-sm text-slate-700 py-1">${u}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 class="font-bold text-[#1B263B] mb-4 flex items-center gap-2">
                            <i data-lucide="folder-open" class="w-4 h-4 text-[#C5A021]"></i> 
                            DOCUMENT REPOSITORY
                        </h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            ${client.cases[0].documents.map(doc => `
                                <div class="flex items-center justify-between p-4 border bg-white hover:border-[#C5A021] transition-all group">
                                    <div class="flex items-center gap-3">
                                        <i data-lucide="file-text" class="text-[#C5A021]"></i>
                                        <div>
                                            <p class="text-sm font-bold text-[#1B263B]">${doc.name}</p>
                                            <p class="text-[10px] text-slate-400">${doc.date} • ${doc.size}</p>
                                        </div>
                                    </div>
                                    <button class="text-slate-300 group-hover:text-[#1B263B] transition-colors">
                                        <i data-lucide="download" class="w-5 h-5"></i>
                                    </button>
                                </div>
                            `).join('')}
                            <div class="flex items-center justify-center p-4 border-2 border-dashed border-slate-200 cursor-pointer hover:bg-slate-50 transition-all">
                                <div class="text-center">
                                    <i data-lucide="plus" class="mx-auto w-5 h-5 text-slate-400"></i>
                                    <p class="text-[10px] text-slate-400 uppercase mt-1">Upload Document</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <!-- Sidebar Info -->
                <div class="space-y-8">
                    <section class="bg-[#1B263B] text-white p-6">
                        <h4 class="text-xs font-bold uppercase tracking-widest text-[#C5A021] mb-6">Financial Summary</h4>
                        <div class="space-y-4">
                            <div class="flex justify-between border-b border-white/10 pb-2">
                                <span class="text-sm opacity-60">Total Fee</span>
                                <span class="font-bold">${client.billing.total}</span>
                            </div>
                            <div class="flex justify-between border-b border-white/10 pb-2">
                                <span class="text-sm opacity-60">Paid</span>
                                <span class="font-bold text-green-400">${client.billing.paid}</span>
                            </div>
                            <div class="flex justify-between pt-2">
                                <span class="text-sm font-bold">Balance Due</span>
                                <span class="text-xl font-bold text-[#C5A021]">${client.billing.balance}</span>
                            </div>
                        </div>
                        <button class="w-full mt-8 border border-[#C5A021] text-[#C5A021] py-2 text-[10px] font-bold hover:bg-[#C5A021] hover:text-[#1B263B] transition-all">
                            GENERATE INVOICE
                        </button>
                    </section>

                    <section class="bg-slate-50 p-6 border">
                        <h4 class="text-xs font-bold uppercase text-[#1B263B] mb-4">Upcoming Schedule</h4>
                        <div class="space-y-4">
                            <div class="p-3 bg-white border-l-4 border-[#C5A021]">
                                <p class="text-xs text-slate-400">Hearing Date</p>
                                <p class="font-bold text-sm">${client.cases[0].next_hearing}</p>
                                <p class="text-[10px] text-slate-400">02:30 PM • Court Hall 4</p>
                            </div>
                            <div class="p-3 bg-white border-l-4 border-[#1B263B]">
                                <p class="text-xs text-slate-400">Chamber Meet</p>
                                <p class="font-bold text-sm">${client.appointments[0].date}</p>
                                <p class="text-[10px] text-slate-400">${client.appointments[0].time} • Bommanahalli</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
            
            <div class="mt-12 pt-8 border-t flex justify-between items-center">
                <button onclick="location.reload()" class="text-xs text-red-500 font-bold hover:underline">SECURE LOGOUT</button>
                <span class="text-[10px] text-slate-300">Session ID: ${Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
            </div>
        </div>
    `;
    lucide.createIcons();
}
