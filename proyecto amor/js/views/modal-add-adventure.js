export default {
    open: (app) => {
        const container = document.getElementById('modal-container');
        if (!container) return;

        // Populate Modal HTML
        container.innerHTML = `
            <div class="fixed inset-0 bg-text-main/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"></div>
            <div class="fixed inset-0 z-50 overflow-y-auto w-full h-full flex items-center justify-center p-4">
                <div class="relative w-full max-w-md bg-white rounded-2xl shadow-[0_10px_40px_rgba(255,133,161,0.4)] border-4 border-primary overflow-hidden animate-in zoom-in-95 duration-200">
                    
                    <!-- Header -->
                    <div class="bg-primary/10 p-4 border-b border-primary/20 flex justify-between items-center">
                        <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-primary">edit_square</span>
                            <h2 class="text-primary-dark font-bold font-pixel text-xs uppercase">New Adventure</h2>
                        </div>
                        <button id="close-modal" class="text-text-main/50 hover:text-red-500">
                            <span class="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    <!-- Form -->
                    <form id="add-adventure-form" class="p-6 flex flex-col gap-4">
                        
                        <!-- Type Selection -->
                        <div class="grid grid-cols-3 gap-2">
                            ${createRadioOption('type', 'date', 'Date', 'favorite', true)}
                            ${createRadioOption('type', 'trip', 'Trip', 'flight')}
                            ${createRadioOption('type', 'event', 'Event', 'local_activity')}
                        </div>

                        <!-- Inputs -->
                        <div class="flex flex-col gap-1">
                            <label class="text-[10px] uppercase font-bold text-text-main/60 pl-1">Title</label>
                            <input type="text" name="title" required class="w-full bg-background-light border-2 border-border-color rounded-xl px-4 py-3 font-bold text-text-main focus:border-primary focus:outline-none placeholder-text-main/30" placeholder="Epic Dinner...">
                        </div>

                        <div class="flex flex-col gap-1">
                            <label class="text-[10px] uppercase font-bold text-text-main/60 pl-1">Date</label>
                            <input type="date" name="date" required class="w-full bg-background-light border-2 border-border-color rounded-xl px-4 py-3 font-bold text-text-main focus:border-primary focus:outline-none">
                        </div>

                        <div class="flex flex-col gap-1">
                            <label class="text-[10px] uppercase font-bold text-text-main/60 pl-1">Description</label>
                            <textarea name="description" rows="3" class="w-full bg-background-light border-2 border-border-color rounded-xl px-4 py-3 text-sm text-text-main focus:border-primary focus:outline-none resize-none" placeholder="What happened?"></textarea>
                        </div>
                        
                        <!-- Submit -->
                        <button type="submit" class="mt-2 w-full bg-primary text-white font-pixel text-xs py-4 rounded-xl border-b-4 border-primary-dark active:border-0 active:translate-y-1 transition-all shadow-lg hover:bg-primary-dark">
                            SAVE GAME
                        </button>
                    </form>
                </div>
            </div>
        `;

        container.classList.remove('hidden');

        // Logic
        document.getElementById('close-modal').addEventListener('click', () => {
            container.classList.add('hidden');
        });

        document.getElementById('add-adventure-form').addEventListener('submit', (e) => {
            e.preventDefault();
            // Mock Save
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData.entries());

            console.log('Saving Adventure:', data);

            app.user.xp += 100;
            app.user.lovePoints += 50;

            app.showToast('Adventure Saved! +100 XP');
            container.classList.add('hidden');

            // Refresh Map (Simple reload for now)
            app.navigate('/map');
        });
    }
}

function createRadioOption(name, value, label, icon, checked = false) {
    return `
    <label class="cursor-pointer group">
        <input type="radio" name="${name}" value="${value}" class="peer sr-only" ${checked ? 'checked' : ''}>
        <div class="flex flex-col items-center justify-center py-2 rounded-xl border-2 border-transparent bg-background-light peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary transition-all text-text-main/60 hover:bg-border-color/20">
            <span class="material-symbols-outlined text-xl mb-1">${icon}</span>
            <span class="text-[10px] font-bold uppercase">${label}</span>
        </div>
    </label>
    `;
}
