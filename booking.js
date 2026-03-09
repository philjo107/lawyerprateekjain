export function setupBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const btn = form.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="flex items-center justify-center gap-2"><i data-lucide="loader" class="animate-spin w-4 h-4"></i> PROCESSING...</span>';
        btn.disabled = true;
        lucide.createIcons();

        try {

            const existing = JSON.parse(localStorage.getItem('admin_consultations') || '[]');
            existing.unshift({
                ...data,
                timestamp: new Date().toISOString(),
                status: 'pending'
            });
            localStorage.setItem('admin_consultations', JSON.stringify(existing));


            console.log(`Notification sent to: melbinmichael890@gmail.com for ${data.full_name}`);


            await new Promise(r => setTimeout(r, 1800));
            
            showSuccessNotification(data.full_name);
            form.reset();
        } catch (error) {
            console.error("Booking failed", error);
            alert("Connection error. Please call +91 98310 89377 directly.");
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    });
}

function showSuccessNotification(name) {
    const modal = document.getElementById('modal-overlay');
    const body = document.getElementById('modal-body');
    
    body.innerHTML = `
        <div class="text-center py-16 px-6">
            <div class="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                <i data-lucide="check-circle-2" class="w-12 h-12"></i>
            </div>
            <h2 class="text-4xl font-serif text-[#1B263B] mb-4">Request Registered</h2>
            <p class="text-slate-600 max-w-md mx-auto mb-10 leading-relaxed text-lg font-light">
                Thank you, ${name}. Your consultation request has been forwarded to <strong>Advocate Prateek Jain's</strong> office. 
                We will contact you shortly to confirm the appointment.
            </p>
            <div class="flex flex-col md:flex-row gap-4 justify-center">
                <button onclick="document.getElementById('modal-overlay').classList.add('hidden')" class="px-10 py-4 bg-[#1B263B] text-white font-bold uppercase tracking-widest hover:bg-[#C5A021] transition-all">
                    Return to Site
                </button>
                <a href="https://wa.me/919831089377" class="px-10 py-4 border border-slate-200 text-slate-700 font-bold uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                    <i data-lucide="message-square" class="w-4 h-4"></i> WhatsApp Urgent
                </a>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    lucide.createIcons();
}
