// Main Engine
var Cup = {
  // 1. Render
  Renderer: class {
    constructor(canvas, ctx) { this.canvas = canvas; this.ctx = ctx; }
    
    Init(canvasId, width, height) {
      this.canvas = canvasId; this.ctx = this.canvas.getContext('2d');
      this.canvas.width = width; this.canvas.height = height; window.onresize = () => { this.canvas.width = width; this.canvas.height = height; };
    }
    
    DrawBox(options = {}) {
      var x = options.x || 0; var y = options.y || 0;
      var width = options.width || 0; var height = options.height || 0;
      var color = options.color || "#ffffff"; var sprite = options.sprite || null;
      
      this.ctx.beginPath(); this.ctx.fillStyle = color; this.ctx.fillRect(x, y, width, height); this.ctx.fill(); this.ctx.closePath();
      
      return { x, y, width, height, color, sprite };
    }
    
    DrawCircle(options = {}) {
      var x = options.x || 0; var y = options.y || 0;
      var radius = options.radius || 0;
      var color = options.color || "#ffffff"; var sprite = options.sprite || null;
      
      this.ctx.beginPath(); this.ctx.fillStyle = color; this.ctx.arc(x, y, radius, 0, Math.PI * 2); this.ctx.fill(); this.ctx.closePath();
      
      return { x, y, radius, color, sprite };
    }
  }
};