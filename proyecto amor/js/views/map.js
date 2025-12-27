export default {
    render: async (app) => {
        const div = document.createElement('div');
        div.className = 'w-full flex-1 flex flex-col bg-background-light';

        // Mock Adventures Data (normally fetched from Firestore)
        const ADVENTURES = [
            { id: 1, type: 'date', title: 'The Beginning', date: 'Jan 01', emoji: 'diversity_1', desc: 'Met at the coffee shop.', color: 'border-primary' },
            { id: 2, type: 'date', title: 'First Date', date: 'Feb 14', emoji: 'local_cafe', desc: 'Two cups of coffee...', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnkJfBwwDa_D3QIrjh5I-wEszy4o5p42O12Ay7paSsJhgul1SfyXQASlU2AQANY4MdlnM3YvG6LsGlS45iN8q2BkJW4y97lRZLbacEw3-n4oEFiywy6eNIIje_HqsaXzuImkmnSCeWAbO3FHl7tmk7AW7QlAqPGSfdhQkK6wBun_iN95zMWZ2ZiE2KbvIUH35L4Qme4q9zvHT4m3o4sHV4fRFRImOUxXOyqRwnSz9bdKk2dGm2zP0tN_3Waf67Z47BpQ5xdryNavX5', color: 'border-yellow-400' },
            { id: 3, type: 'trip', title: 'Beach Getaway', date: 'Mar 20', emoji: 'flight_takeoff', desc: 'Current Quest', active: true, color: 'border-primary' }
        ];

        div.innerHTML = `
            <!-- Header -->
            <header class="sticky top-0 z-50 bg-background-light/95 backdrop-blur-sm border-b-4 border-border-color">
                <div class="flex items-center justify-between p-4">
                    <div class="flex items-center gap-3">
                        <button id="btn-back" class="flex items-center justify-center size-10 bg-white rounded-xl shadow-sm border border-border-color text-text-main active:scale-95">
                            <span class="material-symbols-outlined">arrow_back</span>
                        </button>
                        <div>
                            <h1 class="text-primary font-bold font-pixel text-[10px] tracking-wider uppercase">World 1</h1>
                            <h2 class="text-text-main text-lg font-bold leading-none">Our Journey</h2>
                        </div>
                    </div>
                </div>
                <!-- Progress Bar -->
                <div class="h-1.5 w-full bg-white border-y border-border-color/30">
                    <div class="h-full w-[65%] bg-gradient-to-r from-primary to-purple-300 shadow-[0_0_10px_rgba(255,148,194,0.6)] rounded-r-full"></div>
                </div>
            </header>

            <!-- Stats Grid -->
            <section class="p-4 grid grid-cols-3 gap-2">
                ${createStatCard('emoji_events', 'Level', app.user.level, 'text-blue-400')}
                ${createStatCard('hotel_class', 'XP', app.user.xp, 'text-yellow-400')}
                ${createStatCard('favorite', 'Love', app.user.lovePoints, 'text-primary')}
            </section>

            <!-- Timeline -->
            <main class="flex-1 px-4 py-2 relative pb-32">
                 <!-- Background Pattern -->
                <div class="absolute inset-0 pointer-events-none opacity-20" style="background-size: 20px 20px; background-image: radial-gradient(circle, #FFC2D1 1.5px, transparent 1.5px);"></div>
                
                <div class="relative grid grid-cols-[48px_1fr] gap-x-4">
                    <!-- Start Point -->
                    <div class="flex flex-col items-center pt-2">
                        <div class="size-3 bg-primary rounded-full mb-1 shadow-[0_0_10px_rgba(255,133,161,0.6)]"></div>
                        <div class="w-1.5 bg-border-color h-full rounded-full opacity-60"></div>
                    </div>
                    <div class="pb-8 pt-0">
                        <p class="text-text-main/50 text-[10px] font-bold uppercase tracking-widest">Start of Game</p>
                    </div>

                    <!-- Adventures Loop -->
                    ${ADVENTURES.map((adv, index) => createAdventureNode(adv, index === ADVENTURES.length - 1)).join('')}
                    
                </div>
            </main>

            <!-- FAB: Add Adventure -->
            <div class="fixed bottom-6 right-6 z-40">
                <button id="btn-add-adventure" class="flex items-center justify-center size-16 bg-primary text-white rounded-2xl border-2 border-white shadow-[4px_4px_0px_0px_#FFC2D1] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#FFC2D1] active:translate-y-[4px] active:shadow-none transition-all group">
                    <span class="material-symbols-outlined text-4xl group-hover:rotate-90 transition-transform duration-300">add</span>
                </button>
            </div>
            
            <!-- Modal Placeholder (Hidden) -->
            <div id="modal-container" class="hidden relative z-50"></div>
        `;
        return div;
    },
    afterRender: (app) => {
        document.getElementById('btn-back').addEventListener('click', () => app.navigate('/'));

        // Handle clicking an adventure (View Detail)
        document.querySelectorAll('.adventure-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const id = card.dataset.id;
                app.navigate(`/adventure?id=${id}`); // In a real app, this would pass ID
            });
        });

        // Handle Add Adventure
        document.getElementById('btn-add-adventure').addEventListener('click', () => {
            // Determine if we are implementing the modal now or in next step.
            // For now, let's just show a toast since Flow 3 mentions the modal "detailed previously".
            // I will implement the modal logic in the next update to keep files clean.
            import('./modal-add-adventure.js').then(module => {
                module.default.open(app);
            });
        });
    }
}

function createStatCard(icon, label, value, colorClass) {
    return `
    <div class="bg-white border-2 border-border-color rounded-2xl p-2 flex flex-col items-center justify-center relative shadow-[4px_4px_0px_0px_#FFC2D1]">
        <span class="material-symbols-outlined text-2xl ${colorClass} mb-1">${icon}</span>
        <span class="${colorClass} text-[9px] font-bold uppercase tracking-widest mb-0.5">${label}</span>
        <span class="text-text-main text-xl font-black font-display">${value}</span>
    </div>`;
}

function createAdventureNode(adv, isLast) {
    const activeClass = adv.active ? 'border-primary ring-2 ring-primary/30' : 'border-border-color';
    return `
    <!-- Connection Line -->
    <div class="flex flex-col items-center relative group">
        <div class="w-1.5 bg-border-color h-4 rounded-full opacity-60"></div>
        <div class="z-10 flex items-center justify-center size-12 bg-white border-2 ${adv.color.replace('border-', 'border-')} rounded-xl shadow-sm transition-transform cursor-pointer hover:scale-110">
            <span class="material-symbols-outlined text-text-main">${adv.emoji}</span>
        </div>
        <div class="w-1.5 bg-border-color h-full grow rounded-full opacity-60 ${isLast ? 'bg-gradient-to-b from-border-color to-transparent' : ''}"></div>
    </div>

    <!-- Card -->
    <div class="flex flex-col pb-8 pt-2">
        <div class="adventure-card bg-white border ${activeClass} p-4 rounded-2xl shadow-sm relative ml-2 hover:bg-background-light/50 transition-colors cursor-pointer" data-id="${adv.id}">
            <!-- Arrow -->
            <div class="absolute top-4 -left-1.5 w-3 h-3 bg-white border-l border-b ${activeClass} transform rotate-45"></div>
            
            <div class="flex justify-between items-start mb-1">
                <h3 class="text-text-main font-bold leading-tight">${adv.title}</h3>
                <span class="text-primary text-xs font-bold bg-primary/10 px-2 py-0.5 rounded-full">${adv.date}</span>
            </div>
            ${adv.image ? `
            <div class="mt-2 w-full h-24 rounded-lg overflow-hidden bg-background-light border border-border-color relative">
                <img src="${adv.image}" class="w-full h-full object-cover opacity-90">
            </div>` : ''}
            <p class="text-text-main/70 text-sm leading-snug mt-1">${adv.desc}</p>
        </div>
    </div>
    `;
}
