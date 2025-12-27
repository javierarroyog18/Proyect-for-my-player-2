export default {
    render: async (app) => {
        const div = document.createElement('div');
        div.className = 'w-full h-full flex flex-col items-center justify-center p-6 bg-pastel-gradient min-h-[100dvh]';
        div.innerHTML = `
            <div class="w-full max-w-sm bg-white border-4 border-border-color rounded-lg p-6 shadow-[8px_8px_0_0_rgba(255,183,178,0.5)] relative overflow-hidden">
                <!-- Decorative Top Bar -->
                <div class="absolute top-0 left-0 w-full h-4 bg-primary/20 border-b-2 border-border-color flex items-center px-2 gap-1">
                    <div class="w-2 h-2 rounded-full bg-red-400 border border-white"></div>
                    <div class="w-2 h-2 rounded-full bg-yellow-400 border border-white"></div>
                    <div class="w-2 h-2 rounded-full bg-green-400 border border-white"></div>
                </div>

                <div class="mt-4 text-center mb-8">
                    <h1 class="font-pixel text-primary-dark text-xl leading-8 mb-2 drop-shadow-sm">
                        PLAYER<br>SELECT
                    </h1>
                    <div class="flex justify-center gap-4 my-4">
                        <img src="https://api.dicebear.com/9.x/pixel-art/svg?seed=Karla" class="w-16 h-16 rounded border-2 border-border-color bg-background-light" title="Karla">
                        <img src="https://api.dicebear.com/9.x/pixel-art/svg?seed=Javier" class="w-16 h-16 rounded border-2 border-border-color bg-background-light" title="Javier">
                    </div>
                </div>
                
                <form id="login-form" class="flex flex-col gap-4">
                    <div class="flex flex-col gap-1">
                        <label class="font-pixel text-[10px] text-text-main uppercase">Insert Coin (User)</label>
                        <input type="text" id="username" class="font-display w-full bg-background-light border-2 border-border-color rounded px-3 py-2 focus:outline-none focus:border-primary transition-colors placeholder-text-main/30" placeholder="user.name">
                    </div>
                    
                    <div class="flex flex-col gap-1">
                        <label class="font-pixel text-[10px] text-text-main uppercase">Secret Key</label>
                        <input type="password" id="password" class="font-display w-full bg-background-light border-2 border-border-color rounded px-3 py-2 focus:outline-none focus:border-primary transition-colors placeholder-text-main/30" placeholder="••••••••">
                    </div>

                    <button type="submit" class="mt-4 bg-primary hover:bg-primary-dark text-white font-pixel text-xs py-4 rounded border-b-4 border-r-4 border-primary-dark/50 active:border-0 active:translate-y-1 transition-all uppercase tracking-widest shadow-lg">
                        Start Game
                    </button>
                    
                    <p id="error-msg" class="text-center text-red-400 text-xs font-bold h-4"></p>
                </form>
            </div>
            
            <div class="mt-8 text-center opacity-60">
                <p class="font-pixel text-[8px] text-text-main">
                    © 2024 COUPLE GAME<br>INSERT COIN TO CONTINUE
                </p>
            </div>
        `;
        return div;
    },
    afterRender: (app) => {
        const form = document.getElementById('login-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = document.getElementById('username').value;
            const pass = document.getElementById('password').value;

            const result = app.login(user, pass);
            if (!result.success) {
                const errorEl = document.getElementById('error-msg');
                errorEl.innerText = result.message;
                errorEl.classList.add('animate-pulse');
            }
        });
    }
}
