window.onload = () => {
    console.log("RacingRush Initializing...");
    
    const engine = new Engine();
    const ui = new UIManager();
    
    // Add a simple test car entity
    class TestCar extends PhysicsBody {
        constructor(x, y) {
            super(x, y);
            this.enginePower = 5000;
        }
        
        update(dt) {
            // Apply input forces
            if (engine.input.isKeyDown('ArrowUp') || engine.input.isKeyDown('KeyW')) {
                this.applyForce(new Vector2(0, -this.enginePower));
            }
            if (engine.input.isKeyDown('ArrowDown') || engine.input.isKeyDown('KeyS')) {
                this.applyForce(new Vector2(0, this.enginePower));
            }
            if (engine.input.isKeyDown('ArrowLeft') || engine.input.isKeyDown('KeyA')) {
                this.applyForce(new Vector2(-this.enginePower, 0));
            }
            if (engine.input.isKeyDown('ArrowRight') || engine.input.isKeyDown('KeyD')) {
                this.applyForce(new Vector2(this.enginePower, 0));
            }
            
            // Add some basic friction
            this.velocity.mult(0.95);
            
            super.update(dt);
        }
        
        render(ctx) {
            ctx.save();
            ctx.translate(this.position.x, this.position.y);
            ctx.fillStyle = 'red';
            ctx.fillRect(-20, -10, 40, 20); // Basic car shape
            ctx.restore();
        }
    }
    
    const playerCar = new TestCar(window.innerWidth / 2, window.innerHeight / 2);
    
    window.addEventListener('start-quick-race', () => {
        engine.addEntity(playerCar);
        engine.start();
    });
};
