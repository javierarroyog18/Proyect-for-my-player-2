export default {
    render: async (app) => {
        const div = document.createElement('div');
        div.className = 'w-full flex-1 flex flex-col';

        // Header from previous file
        const header = `
            <header class="relative z-20 flex items-center justify-between p-4 pb-2 pt-6">
                <!-- Maintenance -->
                <button id="btn-maintenance" class="text-text-main hover:text-primary-dark transition-colors flex size-10 items-center justify-center rounded border border-border-color bg-white/40 backdrop-blur-sm shadow-sm active:scale-95">
                    <span class="material-symbols-outlined" style="font-size: 20px;">settings</span>
                </button>
                
                <!-- Status -->
                <div class="flex flex-col items-center">
                    <h2 class="text-primary-dark text-[10px] font-pixel uppercase mb-1 drop-shadow-sm">Level: ${app.user.level}</h2>
                    <div class="flex gap-1">
                        ${Array(3).fill('<span class="material-symbols-outlined text-primary" style="font-size: 14px; font-variation-settings: \'FILL\' 1;">favorite</span>').join('')}
                    </div>
                </div>
                
                <!-- Logout (Replaces Music for now as util) -->
                <button id="btn-logout" class="text-text-main hover:text-red-500 transition-colors flex size-10 items-center justify-center rounded border border-border-color bg-white/40 backdrop-blur-sm shadow-sm active:scale-95">
                    <span class="material-symbols-outlined" style="font-size: 20px;">logout</span>
                </button>
            </header>
        `;

        const mainContent = `
            <main class="flex-1 flex flex-col items-center justify-start relative z-20 px-4 pt-4 pb-8 gap-6">
                
                <!-- Hero Image -->
                <div class="w-full relative group cursor-pointer hover:scale-[1.01] transition-transform duration-500">
                    <div class="absolute -inset-1 bg-gradient-to-b from-accent to-secondary/50 rounded-lg blur-sm"></div>
                    <div class="relative w-full aspect-square bg-white rounded-lg border-4 border-white overflow-hidden shadow-[0_4px_20px_rgba(255,148,194,0.3)]">
                        <div class="w-full h-full bg-center bg-cover pixelated" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCGqC_W2KP7B1r2wZ4y8zvlWb-xT2YjRzhQOr3-vcjSswltPS1K1bhkXxddIc_HHTCW799tV15Isd6svJ2xSPGEIBIwlVmUJzaSxvzhMzeVMZ42Rl41edOpUtcAHAhyK9H-ePslwU2x3_m1W92LoHPRk6K-XfeaqVywEr2cWdjd6vY8Bk6yAKDtMJnOYfKoDayJfckTyNJVVxW8url2kitM6djjX3B9SveRIyi_VGN3VGz9CX2G5vljtbjLVt7oVY-NqwnxQj05j7m-"); filter: contrast(1.1) brightness(1.1) saturate(1.1);'></div>
                        <div class="absolute inset-0 bg-gradient-to-t from-background-light/90 via-transparent to-transparent opacity-80"></div>
                        <div class="absolute bottom-0 left-0 w-full p-6 text-center">
                            <h1 class="text-primary-dark text-3xl md:text-4xl font-black leading-tight tracking-tight drop-shadow-[2px_2px_0_rgba(255,255,255,1)]" style="text-shadow: 2px 2px 0px #FFF;">
                                NUESTRA<br/>ROMÁNTICA<br/>HISTORIA
                            </h1>
                        </div>
                    </div>
                </div>

                <!-- Blinking Start -->
                <div class="py-2">
                    <p class="text-text-main/80 text-xs font-pixel animate-blink bg-white/30 px-4 py-2 rounded-full border border-white/50">- PRESS START -</p>
                </div>

                <!-- Navigation Buttons -->
                <div class="w-full flex flex-col gap-3">
                    ${createNavButton('map', 'MAPS', 'bg-secondary', 'map')}
                    ${createNavButton('minigames', 'MINIGAMES', 'bg-primary', 'sports_esports')}
                    ${createNavButton('gallery', 'GALLERY', 'bg-accent', 'photo_library')}
                </div>
            </main>
            
            <footer class="relative z-20 pb-6 pt-2 text-center">
                <p class="text-primary-dark/60 text-[8px] font-pixel uppercase tracking-widest">© 2024 Made with Love</p>
            </footer>
        `;

        div.innerHTML = header + mainContent;
        return div;
    },
    afterRender: (app) => {
        // Navigation Handlers
        document.getElementById('btn-map').addEventListener('click', () => app.navigate('/map'));
        document.getElementById('btn-minigames').addEventListener('click', () => app.navigate('/minigames'));
        document.getElementById('btn-gallery').addEventListener('click', () => app.navigate('/gallery'));

        document.getElementById('btn-maintenance').addEventListener('click', () => app.navigate('/maintenance'));
        document.getElementById('btn-logout').addEventListener('click', () => app.logout());
    }
}

function createNavButton(id, label, colorClass, icon) {
    // Utility to reuse button style
    // Extracting color for hover text is a bit tricky with template literals in CSS classes without full Tailwind JIT in browser, 
    // so we use group-hover with specific text colors or just dark primary.
    return `
    <button id="btn-${id}" class="group relative w-full h-16 bg-white hover:bg-white border-2 border-border-color hover:border-primary-dark/50 text-text-main transition-all duration-200 rounded flex items-center px-4 overflow-hidden shadow-sm hover:translate-y-[-2px] hover:shadow-md active:translate-y-[1px]">
        <div class="absolute left-0 top-0 bottom-0 w-2 ${colorClass} scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom"></div>
        <div class="size-10 rounded-lg ${colorClass}/20 flex items-center justify-center mr-4 group-hover:${colorClass} group-hover:text-white transition-colors text-text-main">
            <span class="material-symbols-outlined">${icon}</span>
        </div>
        <span class="flex-1 text-left font-bold font-pixel text-sm tracking-wider group-hover:text-primary-dark transition-colors">${label}</span>
        <span class="material-symbols-outlined text-border-color group-hover:text-primary-dark transition-colors">chevron_right</span>
    </button>
    `;
}
