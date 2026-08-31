class TrackManager {
    constructor() {
        this.tracks = [];
        this.currentTrackIndex = 0;
        this.initializeTracks();
    }

    initializeTracks() {
        // Track 1: Beginner Oval
        this.tracks.push({
            id: 'track1',
            name: 'Beginner Oval',
            laps: 3,
            difficulty: 1,
            bounds: { width: 4000, height: 3000 },
            startPos: new Vector2(2000, 2500),
            checkpoints: [
                new Vector2(2000, 2500), // Start/Finish
                new Vector2(3500, 1500),
                new Vector2(2000, 500),
                new Vector2(500, 1500)
            ],
            render: (ctx) => {
                ctx.save();
                // Grass background
                ctx.fillStyle = '#228b22';
                ctx.fillRect(0, 0, 4000, 3000);
                
                // Track asphalt
                ctx.fillStyle = '#333';
                ctx.beginPath();
                ctx.roundRect(200, 200, 3600, 2600, 1000); // Outer edge
                ctx.fill();
                
                // Inner grass
                ctx.fillStyle = '#228b22';
                ctx.beginPath();
                ctx.roundRect(600, 600, 2800, 1800, 600); // Inner edge
                ctx.fill();
                
                // Finish line
                ctx.fillStyle = 'white';
                for(let i=0; i<10; i++) {
                    ctx.fillRect(1900 + (i%2 === 0 ? 0 : 20), 2400 + i*20, 20, 20);
                }
                ctx.restore();
            }
        });
        
        // Track 2: Desert Snake
        this.tracks.push({
            id: 'track2',
            name: 'Desert Snake',
            laps: 3,
            difficulty: 2,
            bounds: { width: 5000, height: 5000 },
            startPos: new Vector2(500, 4500),
            checkpoints: [
                new Vector2(500, 4500),
                new Vector2(2500, 4500),
                new Vector2(4500, 2500),
                new Vector2(2500, 500),
                new Vector2(500, 2500)
            ],
            render: (ctx) => {
                ctx.save();
                ctx.fillStyle = '#c2b280';
                ctx.fillRect(0, 0, 5000, 5000);
                
                // Simplified track path
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 400;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.beginPath();
                ctx.moveTo(500, 4500);
                ctx.lineTo(4500, 4500);
                ctx.lineTo(4500, 500);
                ctx.lineTo(500, 500);
                ctx.closePath();
                ctx.stroke();
                ctx.restore();
            }
        });
    }

    getCurrentTrack() {
        return this.tracks[this.currentTrackIndex];
    }
    
    setTrack(index) {
        if(index >= 0 && index < this.tracks.length) {
            this.currentTrackIndex = index;
        }
    }
}
