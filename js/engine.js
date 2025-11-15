// Game Engine for MariCode.py
class GameEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
        this.lastTime = 0;
        this.accumulator = 0;
        this.timestep = 1000/60; // 60 FPS
        this.objects = [];
        this.particles = [];
        this.isRunning = false;
        this.resizeObserver = null;
        
        this.init();
    }

    init() {
        // Set up resize handling
        this.setupResizeObserver();
        
        // Start the game loop
        this.isRunning = true;
        this.gameLoop(0);
    }

    setupResizeObserver() {
        if (this.resizeObserver) this.resizeObserver.disconnect();
        
        this.resizeObserver = new ResizeObserver(entries => {
            this.width = this.canvas.width = window.innerWidth;
            this.height = this.canvas.height = window.innerHeight;
        });
        
        this.resizeObserver.observe(document.body);
    }

    gameLoop(timestamp) {
        if (!this.isRunning) return;

        // Calculate delta time
        let deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;
        
        // Prevent spiral of death
        if (deltaTime > 1000) deltaTime = this.timestep;
        
        // Update game state
        this.accumulator += deltaTime;
        while (this.accumulator >= this.timestep) {
            this.update(this.timestep);
            this.accumulator -= this.timestep;
        }
        
        // Render
        this.render();
        
        // Continue the loop
        requestAnimationFrame((ts) => this.gameLoop(ts));
    }

    update(deltaTime) {
        // Update all game objects
        this.objects.forEach(obj => obj.update && obj.update(deltaTime));
        
        // Update particles
        this.updateParticles(deltaTime);
    }

    updateParticles(deltaTime) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.update(deltaTime);
            
            // Remove dead particles
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Draw background
        this.drawBackground();
        
        // Draw all game objects
        this.objects.forEach(obj => obj.render && obj.render(this.ctx));
        
        // Draw particles on top
        this.renderParticles();
    }

    drawBackground() {
        // Gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, '#1a1a2e');
        gradient.addColorStop(1, '#16213e');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Draw track lines
        this.drawTrack();
    }

    drawTrack() {
        // Draw road
        const roadWidth = this.width * 0.6;
        const roadX = (this.width - roadWidth) / 2;
        
        this.ctx.fillStyle = '#333333';
        this.ctx.fillRect(roadX, 0, roadWidth, this.height);
        
        // Draw road markings
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 4;
        this.ctx.setLineDash([30, 30]);
        
        this.ctx.beginPath();
        this.ctx.moveTo(this.width / 2, 0);
        this.ctx.lineTo(this.width / 2, this.height);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
        
        // Draw road borders
        this.ctx.strokeStyle = '#ffcc00';
        this.ctx.lineWidth = 6;
        
        // Left border
        this.ctx.beginPath();
        this.ctx.moveTo(roadX, 0);
        this.ctx.lineTo(roadX, this.height);
        this.ctx.stroke();
        
        // Right border
        this.ctx.beginPath();
        this.ctx.moveTo(roadX + roadWidth, 0);
        this.ctx.lineTo(roadX + roadWidth, this.height);
        this.ctx.stroke();
    }

    renderParticles() {
        this.particles.forEach(p => p.render(this.ctx));
    }

    createParticles(x, y, count, color, options = {}) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = (options.speed || 1) * (0.5 + Math.random() * 0.5);
            const size = options.size || 2 + Math.random() * 4;
            const life = options.life || 1000 + Math.random() * 1000;
            
            this.particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size,
                color: color || `hsl(${Math.random() * 360}, 100%, 50%)`,
                life: life,
                maxLife: life,
                
                update: function(deltaTime) {
                    this.x += this.vx;
                    this.y += this.vy;
                    this.life -= deltaTime;
                    this.alpha = this.life / this.maxLife;
                },
                
                render: function(ctx) {
                    ctx.save();
                    ctx.globalAlpha = this.alpha;
                    ctx.fillStyle = this.color;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }
            });
        }
    }

    addObject(obj) {
        this.objects.push(obj);
        return obj;
    }

    removeObject(obj) {
        const index = this.objects.indexOf(obj);
        if (index !== -1) {
            this.objects.splice(index, 1);
            return true;
        }
        return false;
    }

    clearObjects() {
        this.objects = [];
    }

    createCar(x, y, color) {
        const car = {
            x: x || this.width / 2,
            y: y || this.height - 100,
            width: 60,
            height: 100,
            color: color || '#ff3366',
            speed: 0,
            maxSpeed: 10,
            acceleration: 0.1,
            rotation: 0,
            
            update: function(deltaTime) {
                // Update position based on speed and rotation
                this.x += Math.sin(this.rotation) * this.speed;
                this.y -= Math.cos(this.rotation) * this.speed;
                
                // Apply friction
                if (Math.abs(this.speed) > 0) {
                    this.speed *= 0.95;
                    if (Math.abs(this.speed) < 0.05) this.speed = 0;
                }
                
                // Keep car on screen
                this.x = Math.max(0, Math.min(this.x, this.width - this.width * 0.4));
                this.y = Math.max(0, Math.min(this.y, this.height - 50));
            },
            
            render: function(ctx) {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                
                // Car body
                ctx.fillStyle = this.color;
                ctx.fillRect(-this.width/2, -this.height/2, this.width, this.height);
                
                // Car details
                ctx.fillStyle = '#000';
                ctx.fillRect(-this.width/2 + 5, -this.height/2 + 10, this.width - 10, 20); // Windshield
                ctx.fillRect(-this.width/2 + 5, this.height/2 - 30, this.width - 10, 20); // Rear window
                
                // Wheels
                ctx.fillStyle = '#333';
                ctx.fillRect(-this.width/2 - 10, -this.height/2 + 15, 10, 20); // Front left
                ctx.fillRect(this.width/2, -this.height/2 + 15, 10, 20); // Front right
                ctx.fillRect(-this.width/2 - 10, this.height/2 - 35, 10, 20); // Rear left
                ctx.fillRect(this.width/2, this.height/2 - 35, 10, 20); // Rear right
                
                // Speed lines when moving
                if (Math.abs(this.speed) > 2) {
                    const speedLineCount = Math.floor(Math.abs(this.speed));
                    for (let i = 0; i < speedLineCount; i++) {
                        const x = (Math.random() - 0.5) * 100 - 50;
                        const y = Math.random() * 100 + 50;
                        const length = 10 + Math.random() * 20;
                        
                        ctx.strokeStyle = `rgba(255, 255, 255, ${0.3 + Math.random() * 0.3})`;
                        ctx.lineWidth = 1 + Math.random() * 2;
                        ctx.beginPath();
                        ctx.moveTo(x, y);
                        ctx.lineTo(x - 10, y + length);
                        ctx.stroke();
                    }
                }
                
                ctx.restore();
                
                // Add exhaust particles when moving forward
                if (this.speed > 1) {
                    const exhaustX = this.x - Math.sin(this.rotation) * this.height/2;
                    const exhaustY = this.y + Math.cos(this.rotation) * this.height/2;
                    
                    this.engine.createParticles(
                        exhaustX,
                        exhaustY,
                        1,
                        '#ff9900',
                        { 
                            speed: 0.5, 
                            size: 2 + Math.random() * 3,
                            life: 500
                        }
                    );
                }
            },
            
            // Control methods
            accelerate: function() {
                this.speed = Math.min(this.speed + this.acceleration, this.maxSpeed);
            },
            
            brake: function() {
                this.speed = Math.max(this.speed - this.acceleration * 2, -this.maxSpeed/2);
            },
            
            turnLeft: function() {
                this.rotation -= 0.05 * (this.speed / this.maxSpeed);
            },
            
            turnRight: function() {
                this.rotation += 0.05 * (this.speed / this.maxSpeed);
            },
            
            // Add reference to engine for particle effects
            engine: this
        };
        
        this.addObject(car);
        return car;
    }
}

// Export for use in other files
window.GameEngine = GameEngine;
