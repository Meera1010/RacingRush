/**
 * Math utilities for game calculations (Vectors, Collision, etc.)
 */
const MathUtils = {
    clamp: function(value, min, max) {
        return Math.max(min, Math.min(max, value));
    },

    lerp: function(a, b, t) {
        return a + (b - a) * t;
    },
    
    degToRad: function(degrees) {
        return degrees * (Math.PI / 180);
    },
    
    radToDeg: function(radians) {
        return radians * (180 / Math.PI);
    }
};

class Vector2 {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    add(v) {
        this.x += v.x;
        this.y += v.y;
        return this;
    }

    sub(v) {
        this.x -= v.x;
        this.y -= v.y;
        return this;
    }

    mult(scalar) {
        this.x *= scalar;
        this.y *= scalar;
        return this;
    }

    mag() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    normalize() {
        const m = this.mag();
        if (m > 0) {
            this.x /= m;
            this.y /= m;
        }
        return this;
    }
    
    clone() {
        return new Vector2(this.x, this.y);
    }
}
