class Engine {
    constructor() {
        this.time = new Time();
        this.input = new InputManager();
        this.renderer = new Renderer('gameCanvas');
        
        this.isRunning = false;
        this.entities = [];
        
        this.loop = this.loop.bind(this);
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.time.lastTime = performance.now();
            requestAnimationFrame(this.loop);
        }
    }

    stop() {
        this.isRunning = false;
    }

    loop() {
        if (!this.isRunning) return;

        this.time.update();
        const dt = this.time.deltaTime;

        this.update(dt);
        this.render();

        requestAnimationFrame(this.loop);
    }

    update(dt) {
        for (let entity of this.entities) {
            if (entity.update) {
                entity.update(dt);
            }
        }
    }

    render() {
        this.renderer.clear();
        
        for (let entity of this.entities) {
            if (entity.render) {
                entity.render(this.renderer.ctx);
            }
        }
    }
    
    addEntity(entity) {
        this.entities.push(entity);
    }
}
