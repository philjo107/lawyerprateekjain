import { blogArticles } from './data.js';

export function renderBlogGrid() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;

    blogArticles.forEach(article => {
        const card = document.createElement('div');
        card.className = 'group cursor-pointer reveal overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-500';
        card.innerHTML = `
            <div class="relative h-48 overflow-hidden">
                <img src="${article.image}" alt="${article.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                <div class="absolute top-4 left-4 bg-[#C5A021] text-[#1B263B] text-[10px] font-bold px-2 py-1 uppercase tracking-tighter">
                    ${article.category}
                </div>
            </div>
            <div class="p-6">
                <p class="text-[10px] text-slate-400 font-bold mb-2 uppercase tracking-widest">${article.date}</p>
                <h3 class="font-serif text-lg mb-4 text-[#1B263B] group-hover:text-[#C5A021] transition-colors leading-tight">${article.title}</h3>
                <p class="text-xs text-slate-500 leading-relaxed mb-6 line-clamp-3">${article.excerpt}</p>
                <div class="flex items-center justify-between">
                    <span class="text-[10px] font-bold text-[#1B263B] border-b border-[#C5A021] pb-1">READ INSIGHT</span>
                    <i data-lucide="arrow-right" class="w-4 h-4 text-[#C5A021] transform group-hover:translate-x-1 transition-transform"></i>
                </div>
            </div>
        `;
        card.addEventListener('click', () => renderArticleDetail(article));
        grid.appendChild(card);
    });
    lucide.createIcons();
}

function renderArticleDetail(article) {
    const modal = document.getElementById('modal-overlay');
    const body = document.getElementById('modal-body');
    
    body.innerHTML = `
        <article class="max-w-3xl mx-auto py-12 px-6">
            <header class="mb-10 text-center">
                <span class="text-[#C5A021] text-xs font-bold uppercase tracking-[0.3em]">${article.category}</span>
                <h1 class="text-4xl md:text-5xl font-serif text-[#1B263B] mt-4 mb-6 leading-tight">${article.title}</h1>
                <div class="flex items-center justify-center gap-6 text-xs text-slate-400">
                    <span>${article.date}</span>
                    <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span>By Advocate Prateek Jain</span>
                </div>
            </header>
            
            <img src="${article.image}" class="w-full aspect-video object-cover mb-12 shadow-2xl" alt="${article.title}">
            
            <div class="prose prose-slate max-w-none space-y-6 text-slate-600 leading-relaxed font-sans">
                <p class="text-xl font-serif italic text-slate-500 border-l-4 border-[#C5A021] pl-6 py-2">
                    In the rapidly evolving legal landscape of Bengaluru, understanding the nuances of local property laws and court procedures is essential for both individuals and businesses.
                </p>
                <p>
                    Bengaluru is not just a tech hub; it's a city with unique land history. From the BDA layouts to revenue land transformations, the complexity of title verification requires a meticulous eye. This article aims to break down the most critical components of ${article.title.toLowerCase()}.
                </p>
                <h4 class="text-[#1B263B] font-bold text-lg mt-12 mb-4">Key Takeaways for Citizens in Bommanahalli</h4>
                <p>
                    If you are residing or operating a business near Hosur Road or Bommanahalli, local jurisdiction plays a significant role. Always ensure your documentation is vetted by a local expert who understands the specific zonal requirements of the city.
                </p>
                <div class="bg-slate-50 p-8 border border-slate-100 my-10">
                    <h5 class="text-[#1B263B] font-bold uppercase text-xs tracking-widest mb-4">Strategic Advice</h5>
                    <p class="text-sm">Whether it's property litigation or corporate compliance, early legal intervention is 70% cheaper than retrospective damage control. Ensure you have your contracts reviewed before execution.</p>
                </div>
            </div>
            
            <footer class="mt-16 pt-12 border-t border-slate-100">
                <div class="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div class="text-xs text-slate-400">
                        <p class="font-bold uppercase tracking-widest text-slate-600 mb-1">Keywords</p>
                        ${article.keywords}
                    </div>
                    <button onclick="document.getElementById('modal-overlay').classList.add('hidden')" class="bg-[#1B263B] text-white px-8 py-3 text-xs font-bold hover:bg-[#C5A021] transition-all">
                        BACK TO INSIGHTS
                    </button>
                </div>
            </footer>
        </article>
    `;
    
    modal.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
