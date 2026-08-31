class Time {
    constructor() {
        this.deltaTime = 0;
        this.lastTime = performance.now();
        this.fps = 0;
    }

    update() {
        const currentTime = performance.now();
        this.deltaTime = (currentTime - this.lastTime) / 1000.0;
        this.lastTime = currentTime;
        this.fps = 1 / this.deltaTime;
    }
}
