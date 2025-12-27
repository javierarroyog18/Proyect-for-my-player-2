export default {
    render: async (app) => {
        const div = document.createElement('div');
        div.className = 'w-full flex-1 flex flex-col bg-background-light';

        div.innerHTML = `
            <div class="p-4 border-b border-border-color bg-white flex items-center gap-3 shadow-sm">
                <button id="btn-back-maint" class="text-text-main hover:text-primary">
                    <span class="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 class="font-pixel text-text-main text-sm">System Config</h1>
            </div>

            <div class="p-4 flex flex-col gap-6">
                <!-- Add Love Points -->
                <section class="bg-white border-2 border-border-color rounded-xl p-4 shadow-[4px_4px_0_0_#A2D2FF]">
                    <h2 class="font-bold text-primary-dark text-sm uppercase mb-2 flex items-center gap-2">
                        <span class="material-symbols-outlined">favorite</span> Add Love Points
                    </h2>
                    <div class="flex gap-2">
                        <input id="inputs-points" type="number" class="flex-1 bg-background-light border border-border-color rounded-lg px-3 py-2 font-pixel text-xs focus:outline-none focus:border-secondary" placeholder="0">
                        <button id="btn-add-points" class="bg-secondary text-white font-pixel text-[10px] px-4 rounded-lg border-b-4 border-blue-300 active:border-0 active:translate-y-1">ADD</button>
                    </div>
                </section>

                <!-- Manage Prizes -->
                <section class="bg-white border-2 border-border-color rounded-xl p-4 shadow-[4px_4px_0_0_#FFC8DD]">
                    <div class="flex justify-between items-center mb-4">
                        <h2 class="font-bold text-text-main text-sm uppercase flex items-center gap-2">
                            <span class="material-symbols-outlined">redeem</span> Prizes Database
                        </h2>
                        <button class="text-primary text-[10px] font-bold border border-primary px-2 py-1 rounded hover:bg-primary hover:text-white transition-colors">NEW</button>
                    </div>
                    
                    <div class="flex flex-col gap-2">
                        ${['Dinner Date', 'Massage', 'Cinema'].map(prize => `
                            <div class="flex items-center justify-between bg-background-light p-2 rounded border border-border-color/50">
                                <span class="text-xs font-bold text-text-main">${prize}</span>
                                <div class="flex gap-1">
                                    <button class="text-blue-400 hover:bg-blue-50 p-1 rounded"><span class="material-symbols-outlined text-sm">edit</span></button>
                                    <button class="text-red-400 hover:bg-red-50 p-1 rounded"><span class="material-symbols-outlined text-sm">delete</span></button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            </div>
        `;
        return div;
    },
    afterRender: (app) => {
        document.getElementById('btn-back-maint').addEventListener('click', () => app.navigate('/'));

        document.getElementById('btn-add-points').addEventListener('click', () => {
            const input = document.getElementById('inputs-points');
            const val = parseInt(input.value);
            if (val > 0) {
                app.user.lovePoints += val;
                localStorage.setItem('user', JSON.stringify(app.user)); // Persist mock
                app.showToast(`Added ${val} Love Points!`);
                input.value = '';
            }
        });
    }
}
