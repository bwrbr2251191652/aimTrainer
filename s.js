const area = document.getElementById("area");
const ball = document.getElementById("ball");
const scoreEl = document.getElementById("score");
let aF;
let interval = 500;
let last = 0;
let score = 0;
let clicked = false;

ball.addEventListener("mousedown", (event) => {
	event.preventDefault();
	if(clicked) return;
	clicked = true;
	scoreEl.textContent = ++score;
	ball.hidden = true;
})
ball.addEventListener("touchstart", (event) => {
	event.preventDefault();
	if(clicked) return;
	clicked = true;
	scoreEl.textContent = ++score;
	ball.hidden = true;
})

function start(time){
	if(time - last >= interval){
		last = time;
		ball.hidden = false;
		clicked = false;
		ball.style.left = `${Math.floor(Math.random() * (area.getBoundingClientRect().width - ball.getBoundingClientRect().width))}px`;
		ball.style.top = `${Math.floor(Math.random() * (area.getBoundingClientRect().height - ball.getBoundingClientRect().width))}px`;
	}
	aF = requestAnimationFrame(start);
}
aF = requestAnimationFrame(start);