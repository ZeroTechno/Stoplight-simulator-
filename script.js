let circ = 1; 

function ChangeColor() {
  if (circ === 1) {
    document.getElementById('cir1').style.background = 'red';
    document.getElementById('cir2').style.background = 'white';
    document.getElementById('cir3').style.background = 'white';
    circ++; 
  } else if (circ === 2) {
    document.getElementById('cir1').style.background = 'white';
    document.getElementById('cir2').style.background = 'orange';
    document.getElementById('cir3').style.background = 'white';
    circ++; 
  } else if (circ === 3) {
    document.getElementById('cir1').style.background = 'white';
    document.getElementById('cir2').style.background = 'white';
    document.getElementById('cir3').style.background = 'green';
    circ++; 
  } else if (circ === 4) {
    document.getElementById('cir1').style.background = 'white';
    document.getElementById('cir2').style.background = 'white';
    document.getElementById('cir3').style.background = 'white';
    circ = 1; 
  }
}