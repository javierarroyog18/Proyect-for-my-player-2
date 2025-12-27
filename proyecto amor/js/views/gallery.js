export default {
    render: async (app) => {
        const div = document.createElement('div');
        div.className = 'w-full flex-1 flex flex-col bg-background-light';

        // Mock Images
        const GALLERY_ITEMS = [
            { id: 1, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnkJfBwwDa_D3QIrjh5I-wEszy4o5p42O12Ay7paSsJhgul1SfyXQASlU2AQANY4MdlnM3YvG6LsGlS45iN8q2BkJW4y97lRZLbacEw3-n4oEFiywy6eNIIje_HqsaXzuImkmnSCeWAbO3FHl7tmk7AW7QlAqPGSfdhQkK6wBun_iN95zMWZ2ZiE2KbvIUH35L4Qme4q9zvHT4m3o4sHV4fRFRImOUxXOyqRwnSz9bdKk2dGm2zP0tN_3Waf67Z47BpQ5xdryNavX5', date: 'Jan 01', note: 'First coffee' },
            { id: 2, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGqC_W2KP7B1r2wZ4y8zvlWb-xT2YjRzhQOr3-vcjSswltPS1K1bhkXxddIc_HHTCW799tV15Isd6svJ2xSPGEIBIwlVmUJzaSxvzhMzeVMZ42Rl41edOpUtcAHAhyK9H-ePslwU2x3_m1W92LoHPRk6K-XfeaqVywEr2cWdjd6vY8Bk6yAKDtMJnOYfKoDayJfckTyNJVVxW8url2kitM6djjX3B9SveRIyi_VGN3VGz9CX2G5vljtbjLVt7oVY-NqwnxQj05j7m-', date: 'Jan 15', note: 'Star gazing' },
            // Add placeholders
            ...Array(6).fill({ id: null, src: null })
        ];

        div.innerHTML = `
            <!-- Header -->
            <div class="sticky top-0 z-40 bg-background-light/95 backdrop-blur-sm border-b border-border-color p-4 flex justify-between items-center">
                <button id="btn-back-gallery" class="size-10 flex items-center justify-center rounded-xl bg-white border border-border-color shadow-sm active:scale-95">
                    <span class="material-symbols-outlined">arrow_back</span>
                </button>
                <div class="text-center">
                    <h1 class="font-pixel text-primary-dark text-xs uppercase">Your Memories</h1>
                    <p class="text-xs text-text-main/60 font-bold">${GALLERY_ITEMS.filter(i => i.src).length} PHOTOS</p>
                </div>
                <button id="btn-upload" class="size-10 flex items-center justify-center rounded-xl bg-secondary text-white border border-white shadow-sm active:scale-95">
                    <span class="material-symbols-outlined">add_a_photo</span>
                </button>
            </div>

            <!-- Grid -->
            <div class="grid grid-cols-2 gap-3 p-4 pb-20">
                ${GALLERY_ITEMS.map((item, idx) => `
                    <div class="aspect-square bg-white border-2 border-border-color rounded-xl p-1 shadow-sm relative overflow-hidden group">
                        ${item.src
                ? `<img src="${item.src}" class="w-full h-full object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform" onclick="app.showToast('Opening full view...', 'info')">
                               <div class="absolute bottom-1 right-1 bg-black/50 text-white text-[9px] px-1 rounded font-pixel backdrop-blur-sm">${item.date}</div>`
                : `<div class="w-full h-full flex flex-col items-center justify-center text-border-color/40 bg-background-light/50 rounded-lg border-2 border-dashed border-border-color/30">
                                <span class="material-symbols-outlined text-3xl">image</span>
                               </div>`
            }
                    </div>
                `).join('')}
            </div>
            
            <!-- Upload Modal (Hidden Logic for now can reuse similar pattern as Adventure Modal) -->
        `;
        return div;
    },
    afterRender: (app) => {
        document.getElementById('btn-back-gallery').addEventListener('click', () => app.navigate('/'));
        document.getElementById('btn-upload').addEventListener('click', () => app.showToast('Opening Camera Roll...'));
    }
}
