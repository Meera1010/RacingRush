class UIManager {
    constructor() {
        this.screens = document.querySelectorAll('.screen');
        
        // Buttons
        document.getElementById('btn-quick-race').addEventListener('click', () => {
            this.showScreen('hud');
            // Trigger event to start game
            window.dispatchEvent(new Event('start-quick-race'));
        });
    }
    
    showScreen(screenId) {
        this.screens.forEach(s => s.classList.remove('active'));
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
        }
    }
}
