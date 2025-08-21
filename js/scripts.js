const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dots .dot');
const numberIndicator = document.querySelector('.numbers');

let active = 0;
const total = items.length;

function update(direction) {
   
    items[active].classList.remove('active');
    dots[active].classList.remove('active');
    
   
    if (direction > 0) {
        active = (active + 1) % total; 
    } else {
        active = (active - 1 + total) % total;
    }
    
   
    items[active].classList.add('active');
    dots[active].classList.add('active');
    
   
    numberIndicator.textContent = `0${active + 1}`.slice(-2); 
}


prevButton.addEventListener('click', () => update(-1));
nextButton.addEventListener('click', () => update(1));


function init() {
    items[active].classList.add('active');
    dots[active].classList.add('active');
    numberIndicator.textContent = `0${active + 1}`.slice(-2);
}

init();