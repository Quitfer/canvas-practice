function draw() {
  var canvas = document.getElementById('canvas');
  var ctx = canvas.getContext('2d');
 
  // Draw slice
  ctx.drawImage(document.getElementById('source'),
    15, 20, 220, 230, 23, 20, 187, 175);
 
  // Draw frame
  ctx.drawImage(document.getElementById('frame'), 0, 0);
}