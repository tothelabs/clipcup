// 1. Render
class Renderer {
  constructor(canvas, ctx) { this.canvas = canvas; this.ctx = ctx; }
    
  Init(canvasId, width, height) {
    this.canvas = canvasId; this.ctx = this.canvas.getContext('2d');
    this.canvas.width = width; this.canvas.height = height; window.onresize = () => { this.canvas.width = width; this.canvas.height = height; };
  }
  
  DrawImage(options = {}) {
    var x = options.x ?? 0; var y = options.y ?? 0; var width = options.width ?? 0; var height = options.height ?? 0; var image = options.image || null;
    if (!image) return { x, y, width, height, image };
    
    var scale = Math.max(width / image.width, height / image.height); var drawWidth = image.width * scale; var drawHeight = image.height * scale; var drawX = x + (width - drawWidth) / 2; var drawY = y + (height - drawHeight) / 2;
    
    this.ctx.save(); this.ctx.beginPath(); this.ctx.rect(x, y, width, height); this.ctx.clip(); this.ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight); this.ctx.restore();
    
    return { x, y, width, height, image };
  }
  
  DrawVideo(options = {}) {
    var x = options.x ?? 0; var y = options.y ?? 0; var width = options.width ?? 0; var height = options.height ?? 0; var video = options.video || null;
    
    var scale = Math.max(width / video.width, height / video.height); var drawWidth = image.width * scale; var drawHeight = image.height * scale; var drawX = x + (width - drawWidth) / 2; var drawY = y + (height - drawHeight) / 2;
  }
}

// 2. Load Image
function LoadImage(file) { return new Promise((resolve, reject) => { var img = new Image(); img.onload = () => resolve(img); img.onerror = reject; img.src = URL.createObjectURL(file); });
}