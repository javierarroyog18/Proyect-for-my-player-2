export default {
    render: async (app) => {
        const div = document.createElement('div');
        div.className = 'w-full flex-1 flex flex-col bg-background-light items-center';

        div.innerHTML = `
            <!-- Header -->
            <div class="w-full flex justify-between items-center p-4">
                <button id="btn-back-game" class="size-10 flex items-center justify-center rounded-full bg-white border-2 border-border-color text-text-main shadow-sm">
                    <span class="material-symbols-outlined">arrow_back</span>
                </button>
                <div class="flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                    <span class="material-symbols-outlined text-primary text-sm">favorite</span>
                    <span id="love-points-display" class="font-bold text-primary text-sm">${app.user.lovePoints}</span>
                </div>
            </div>

            <div class="flex-1 flex flex-col items-center justify-center w-full max-w-xs gap-8 pb-10">
                <!-- Title -->
                <div class="text-center">
                    <h1 class="font-pixel text-xl text-primary-dark mb-2 leading-tight">LOVE<br>MACHINE</h1>
                    <p class="text-xs text-text-main/60 font-bold tracking-widest uppercase">Cost: 25 Hearts</p>
                </div>
                
                <!-- Slot Machine UI -->
                <div class="relative w-full aspect-[4/5] bg-primary rounded-3xl p-4 shadow-[0_10px_0_0_#D946EF] border-4 border-white ring-4 ring-primary/30">
                     <!-- Screen -->
                    <div class="w-full h-40 bg-white border-4 border-primary-dark/30 rounded-xl inner-shadow flex items-center justify-center overflow-hidden relative">
                         <div id="slot-reel" class="flex flex-col items-center transition-transform duration-[2000ms] ease-in-out">
                             <!-- Initial State -->
                             <span class="material-symbols-outlined text-6xl text-primary/30">favorite</span>
                         </div>
                         <!-- Scanlines just for screen -->
                         <div class="absolute inset-0 scanlines opacity-50"></div>
                         <div class="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none h-4"></div>
                         <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none h-4"></div>
                    </div>

                    <!-- Decorative Lights -->
                    <div class="flex justify-between mt-4 px-2">
                        <div class="size-3 bg-yellow-300 rounded-full animate-blink shadow-[0_0_10px_yellow]"></div>
                        <div class="size-3 bg-yellow-300 rounded-full animate-blink shadow-[0_0_10px_yellow]" style="animation-delay: 0.5s"></div>
                        <div class="size-3 bg-yellow-300 rounded-full animate-blink shadow-[0_0_10px_yellow]" style="animation-delay: 1s"></div>
                    </div>

                    <!-- Lever (Visual only for now, can be complex in CSS) -->
                    <!-- Simple Button for interaction -->
                    <button id="btn-spin" class="absolute -bottom-8 left-1/2 -translate-x-1/2 w-full max-w-[80%] bg-gradient-to-b from-yellow-400 to-yellow-600 border-x-4 border-b-8 border-yellow-700 text-white font-pixel text-lg py-4 rounded-xl shadow-xl active:translate-y-2 active:border-b-0 transition-all uppercase tracking-wider group">
                        SPIN!
                    </button>
                </div>
                
                <p id="game-status" class="text-xs font-bold text-center h-4 text-text-main/80"></p>
            </div>
            
            <!-- Result Modal (Hidden by default) -->
            <div id="result-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
                <div class="bg-white p-6 rounded-2xl shadow-2xl text-center border-4 border-primary max-w-xs animate-in zoom-in-50">
                    <span id="result-icon" class="material-symbols-outlined text-6xl text-primary mb-4 animate-bounce">emoji_events</span>
                    <h2 class="font-pixel text-lg text-primary-dark mb-2">WINNER!</h2>
                    <p id="result-message" class="text-text-main font-bold mb-6">Dinner at the Italian place!</p>
                    <button id="btn-close-result" class="bg-secondary text-white px-6 py-2 rounded-lg font-bold shadow-pixel hover:translate-y-0.5 active:translate-y-1">Collect</button>
                </div>
            </div>
        `;
        return div;
    },
    afterRender: (app) => {
        document.getElementById('btn-back-game').addEventListener('click', () => app.navigate('/'));

        const btnSpin = document.getElementById('btn-spin');
        const reel = document.getElementById('slot-reel');
        const status = document.getElementById('game-status');
        const pointsDisplay = document.getElementById('love-points-display');

        btnSpin.addEventListener('click', () => {
            if (app.user.lovePoints < 25) {
                app.showToast('Not enough Love Points!', 'error');
                return;
            }

            // Deduct Points
            app.user.lovePoints -= 25;
            pointsDisplay.innerText = app.user.lovePoints;

            // Animation State
            btnSpin.disabled = true;
            status.innerText = "Spinning...";

            // Simple Animation Simulation
            // Create a blur of icons
            let icons = ['favorite', 'local_cafe', 'flight', 'restaurant', 'movie', 'diamond'];
            let html = '';
            for (let i = 0; i < 20; i++) {
                html += `<span class="material-symbols-outlined text-6xl text-primary/50 my-2 block">${icons[Math.floor(Math.random() * icons.length)]}</span>`;
            }
            reel.innerHTML = html;

            // Animate
            const reelHeight = reel.scrollHeight;
            reel.style.transform = `translateY(-${reelHeight - 150}px)`; // End near bottom

            setTimeout(() => {
                // Determine Result (50% Win)
                const win = Math.random() > 0.5;
                const resultIcon = win ? 'redeem' : 'sentiment_dissatisfied';

                // Reset Reel to single icon
                reel.style.transition = 'none';
                reel.style.transform = 'translateY(0)';
                reel.innerHTML = `<span class="material-symbols-outlined text-6xl text-primary">${resultIcon}</span>`;

                setTimeout(() => {
                    reel.style.transition = 'transform 2s ease-in-out'; // Restore for next spin
                    btnSpin.disabled = false;
                    status.innerText = "";

                    if (win) {
                        const prizes = ["Dinner Date", "Massage Coupon", "Movie Night", "Ice Cream"];
                        const prize = prizes[Math.floor(Math.random() * prizes.length)];
                        showResult(true, prize);
                    } else {
                        showResult(false);
                    }
                }, 100);
            }, 2000);
        });

        function showResult(win, prize) {
            const modal = document.getElementById('result-modal');
            const icon = document.getElementById('result-icon');
            const msg = document.getElementById('result-message');
            const title = modal.querySelector('h2');

            if (win) {
                icon.innerText = 'redeem';
                title.innerText = "YOU WON!";
                msg.innerText = prize;
            } else {
                icon.innerText = 'sentiment_dissatisfied';
                title.innerText = "TRY AGAIN";
                msg.innerText = "Better luck next time, my love!";
            }

            modal.classList.remove('hidden');
        }

        document.getElementById('btn-close-result').addEventListener('click', () => {
            document.getElementById('result-modal').classList.add('hidden');
        });
    }
}
