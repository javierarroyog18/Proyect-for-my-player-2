
// Mock Data (until Firebase is connected)
const MOCK_USER = {
    uid: "user_1",
    name: "Javier", // or Karla
    email: "javier.arroyo", 
    lovePoints: 150,
    xp: 300,
    level: 3,
    avatar: "https://api.dicebear.com/9.x/pixel-art/svg?seed=Javier"
};

const ROUTES = {
    '/': 'views/home.js',
    '/login': 'views/login.js',
    '/map': 'views/map.js',
    '/adventure': 'views/adventure.js', // /adventure?id=123
    '/minigames': 'views/minigame.js',
    '/gallery': 'views/gallery.js',
    '/maintenance': 'views/maintenance.js'
};

class App {
    constructor() {
        this.user = null; // Current logged in user
        this.currentRoute = null;
        this.container = document.getElementById('router-view');
        
        // Initialize
        this.init();
    }

    async init() {
        // user = auth.currentUser (mock for now)
        // Check if user is logged in. If not, redirect to login.
        // For now, let's assume not logged in.
        
        window.onpopstate = () => this.handleRoute();
        
        // Check local storage for mock session
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            this.user = JSON.parse(storedUser);
            this.navigate('/');
        } else {
            this.navigate('/login');
        }
    }

    async navigate(path) {
        window.history.pushState({}, path, window.location.origin + path);
        await this.handleRoute(path);
    }

    async handleRoute(path = window.location.pathname) {
        // Strip origin from path if present
        let cleanPath = path.replace(window.location.origin, '');
        if (cleanPath === '' || cleanPath === '/index.html') cleanPath = '/';

        // Simple router logic
        let viewPath = ROUTES[cleanPath];
        
        // Handle query params (very basic)
        if (!viewPath && cleanPath.includes('?')) {
            const base = cleanPath.split('?')[0];
            viewPath = ROUTES[base];
        }

        if (!viewPath) {
            console.error('Route not found:', cleanPath);
            return; // 404
        }
        
        // Dynamic Import
        try {
            const module = await import(`./${viewPath}`);
            // Clear container
            this.container.innerHTML = '';
            // Render View
            const viewElement = await module.default.render(this);
            this.container.appendChild(viewElement);
            // Post-render hooks
            if (module.default.afterRender) {
                module.default.afterRender(this);
            }
        } catch (e) {
            console.error('Error loading view:', e);
            this.container.innerHTML = `<div class="p-4 text-center text-red-500">Error loading view: ${e.message}</div>`;
        }
    }

    // Global Methods accessible to views
    login(username, password) {
        // Mock Validation
        if ((username === 'karla.tirado' && password === 'Cachito.01') || 
            (username === 'javier.arroyo' && password === 'Banca.25')) {
            
            const name = username.includes('karla') ? 'Karla' : 'Javier';
            this.user = {
                ...MOCK_USER,
                name: name,
                email: username,
                avatar: `https://api.dicebear.com/9.x/pixel-art/svg?seed=${name}`
            };
            localStorage.setItem('user', JSON.stringify(this.user));
            this.navigate('/');
            return { success: true };
        } else {
            return { success: false, message: '¡Credenciales incorrectas!' };
        }
    }

    logout() {
        this.user = null;
        localStorage.removeItem('user');
        this.navigate('/login');
    }
    
    // Toast Notification
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        const colors = type === 'error' ? 'bg-red-400' : 'bg-secondary';
        toast.className = `${colors} text-white px-4 py-2 rounded shadow-pixel animate-bounce text-xs font-bold font-pixel border-2 border-white`;
        toast.innerText = message;
        document.getElementById('toast-container').appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
}

// Start App
window.app = new App();
