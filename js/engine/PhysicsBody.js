class PhysicsBody {
    constructor(x, y) {
        this.position = new Vector2(x, y);
        this.velocity = new Vector2(0, 0);
        this.acceleration = new Vector2(0, 0);
        this.mass = 1000; // kg
        this.rotation = 0; // radians
        this.angularVelocity = 0;
    }

    update(dt) {
        this.velocity.add(new Vector2(this.acceleration.x * dt, this.acceleration.y * dt));
        this.position.add(new Vector2(this.velocity.x * dt, this.velocity.y * dt));
        this.rotation += this.angularVelocity * dt;
        
        // Reset acceleration for next frame
        this.acceleration.x = 0;
        this.acceleration.y = 0;
    }
    
    applyForce(force) {
        let f = new Vector2(force.x / this.mass, force.y / this.mass);
        this.acceleration.add(f);
    }
}
