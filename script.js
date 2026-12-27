function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

var cnv = document.getElementById('cnv');
//cnv.height = window.innerHeight - 50;
var ctx = cnv.getContext('2d');
var cnv2 = document.getElementById('cnv2');
cnv2.height = cnv.height;
var ctx2 = cnv2.getContext('2d');

var introBox = document.getElementById('introBox');
var playBox = document.getElementById('playBox');
var start = document.getElementById('start');
var play = document.getElementById('play');
var scoreBox = document.getElementById('scoreBox');

var prev = document.getElementById('prev');
var next = document.getElementById('next');
var selectCarImg = document.getElementById('selectCarImg');
var selectionBox = document.getElementById('selectionBox');

var notifyText = document.getElementById('notifyText');
var notifyScore = document.getElementById('notifyScore');
var notifyHighScore = document.getElementById('notifyHighScore');
var notifyBox = document.getElementById('notifyBox');
var replayBtn = document.getElementById('replay');

var selectedCar = 10;
var bike, cars = [], carsImg = [];
var margin = 205, carGen, speedUp, score = 0, gameOver = false;
for(var i=0; i<=11-1; i++){
	let newImg = new Image();
	newImg.src = 'images/car'+(i+1)+'.png';
	carsImg.push(newImg);
}
selectCarImg.src = 'images/car'+(selectedCar+1)+'.png';

var road = new Image();
road.src = 'images/road.png';
var coin = new Image();
coin.src = 'images/coin.png';
var bg1 = {x:0,y:0}, bg2 = {x:0,y:-(cnv.height)}, bg3 = {x:0,y:-2*(cnv.height)};


if (!localStorage.carScore) {
	localStorage.carScore = 0;
}

function randInt(min,max){
	return Math.floor(Math.random() * (max - min + 1) + min);
}

function notify(text){
	notifyText.innerHTML = text;
	notifyScore.innerHTML = score;
	notifyHighScore.innerHTML = localStorage.carScore;
	notifyBox.classList.remove('hidden');

	replayBtn.addEventListener('click',function(){
		location.reload();
	});
}

function collision(obj1,obj2){
	var limit = 10;
	var Obj2 = {
		x: obj2.x + limit,
		y: obj2.y + limit,
		w: obj2.w - 2*limit,
		h: obj2.h - 2*limit
	}
	if (obj1.x + obj1.w >= Obj2.x &&
  		obj1.x <= Obj2.x + Obj2.w &&
  		obj1.y + obj1.h >= Obj2.y &&
 		obj1.y <= Obj2.y + Obj2.h) {
    	return true;
	}
	return false;
}

function bgSlide(){
	ctx2.clearRect(0,0,cnv.width,cnv.height);
	bg1.y += myCar.oppVel;
	bg2.y += myCar.oppVel;
	bg3.y += myCar.oppVel;
	if (bg1.y >= cnv.height) {
		bg1.y = bg2.y;
		bg2.y = bg3.y;
		bg3.y = bg3.y - road.height; 
	}
	ctx2.drawImage(road,bg1.x,bg1.y,cnv.width,cnv.height);
	ctx2.drawImage(road,bg2.x,bg2.y,cnv.width,cnv.height);
	ctx2.drawImage(road,bg3.x,bg3.y,cnv.width,cnv.height);
}

function createMyCar(X,Y,carIdx){
	var img = carsImg[carIdx];
	this.self = this;
	this.margin = margin - 30;
	this.x = X;
	this.y = Y;
	this.w = 60;
	this.h = this.w * img.height/img.width;
	this.carIdx = carIdx;
	this.cVel = 10;
	this.vel = 0;
	this.oppVel = 15;
	this.initOppVel = 15;
	this.moveReq;

	ctx.drawImage(img,this.x,this.y,this.w,this.h);

	this.move = function(){
		ctx.clearRect(this.x-1,this.y-1,this.w+2,this.h+2);
		this.x += this.vel;
		bgSlide();
		if (this.x > this.margin && this.x + this.w < cnv.width - this.margin) {
			ctx.drawImage(img,this.x,this.y,this.w,this.h);
		}
		else{
			this.x -= this.vel;
			ctx.drawImage(img,this.x,this.y,this.w,this.h);
		}
		if (!gameOver) {
			this.moveReq = window.requestAnimationFrame(this.move.bind(this));
		}
	};
}


function createCar(X,Y,ID,CarIdx){
	var img;
	this.carIdx;
	this.id = ID;
	if (this.id == 'car') {
		this.carIdx = CarIdx;
		img = carsImg[CarIdx];
	}
	else{
		img = coin;
	}
	this.self = this;
	this.x = X;
	this.y = Y;
	this.w = 60;
	this.h = this.w * img.height/img.width;
	this.vel = {x:0, y:0};
	this.moveReq;

	ctx.drawImage(img,this.x,this.y,this.w,this.h);

	this.move = function(){
		if(!gameOver){
			ctx.clearRect(this.x-1,this.y-1,this.w+2,this.h+2);
			this.x += this.vel.x;
			this.y += this.vel.y;
			if (collision(myCar,this.self)) {
				if(this.id == 'car'){
					gameOver = true;
					clearInterval(speedUp);
					notify('Game Over');
				}
				else{
					score += 5;
					if (score > Number(localStorage.carScore)) {
						localStorage.carScore = score;
					}
					scoreBox.innerHTML = score;
					return;
				}
			}
			if (this.y < cnv.height) {
				ctx.drawImage(img,this.x,this.y,this.w,this.h);
				this.moveReq = window.requestAnimationFrame(this.move.bind(this));
			}
		}
	};
}

async function generateCars(){
	var carCoin = randInt(1,2)
	var x = y = w = h = 0;
	var carLen = cars.length;
	var side = randInt(1,4);
	var time;
	if (myCar.oppVel <= 20) {
		time = randInt(500,600);
	}
	else if(myCar.oppVel <= 30){
		time = randInt(400,500);
	}
	else if(myCar.oppVel <= 45){
		time = randInt(300,400);
	}
	else if(myCar.oppVel <= 60){
		time = randInt(200,300);
	}
	else if(myCar.oppVel <= 85){
		time = randInt(150,200);
	}
	else{
		time = randInt(50,180);
	}

	if (carCoin == 1) {
		var selectCar = randInt(0,carsImg.length-1);
		while(selectCar == selectedCar){
			selectCar = randInt(0,carsImg.length-1);
		}
		y = -(carsImg[selectCar].height);
		x = margin + 125*(side-1);

		cars.push(new createCar(x,y,'car',selectCar));
		var thisCar = cars[carLen];
		thisCar.vel.y = myCar.oppVel;
		thisCar.move();
	}
	else{
		y = -50;
		x = margin + 125*(side-1);

		cars.push(new createCar(x,y,'coin'));
		var thisCar = cars[carLen];
		thisCar.vel.y = myCar.oppVel;
		thisCar.move();
	}

	await sleep(time);
	if (!gameOver)
		carGen = window.requestAnimationFrame(generateCars);
}

prev.onclick = function(){
	if (selectedCar > 0) {
		selectedCar--;
	}
	else{
		selectedCar = carsImg.length-1;
	}
	selectCarImg.src = 'images/car'+(selectedCar+1)+'.png';
};

next.onclick = function(){
	if (selectedCar < carsImg.length-1) {
		selectedCar++;
	}
	else{
		selectedCar = 0;
	}
	selectCarImg.src = 'images/car'+(selectedCar+1)+'.png';
};

start.onclick = function(){
	introBox.classList.add('hidden');
	selectionBox.classList.remove('hidden');
};

play.onclick = function(){
	selectionBox.classList.add('hidden');
	playBox.classList.remove('hidden');
};

var check = setInterval(function(){
	var allLoaded = true;
	if (playBox.classList.contains('hidden') ||
		!road.complete || road.naturalHeight === 0 ||
		!coin.complete || coin.naturalHeight === 0) {
		allLoaded = false;
	}
	else{
		for(var i=0; i<carsImg.length; i++){
			if (!carsImg[i].complete || carsImg[i].naturalHeight === 0) {
				allLoaded = false;
				break;
			}
		}
	}
	
	if (allLoaded) {
		clearInterval(check);
		myCar = new createMyCar(cnv.width/2-30, cnv.height-150,selectedCar);
		myCar.move();
		speedUp = setInterval(function(){
			myCar.oppVel++;
			myCar.initOppVel += 0.1;
		},2000);		
		generateCars();
	}
},50);

document.onkeydown = function(e){ // LURD
	if (!introBox.classList.contains('hidden') && e.keyCode == 13) {
		start.click();
	}
	else if (!selectionBox.classList.contains('hidden')) {
		if (e.keyCode == 13) {
			play.click();
		}
		if (e.keyCode == 37) { // left
			prev.click();
		}
		if (e.keyCode == 39) { // right
			next.click();
		}
	}

	if (!playBox.classList.contains('hidden')) {
		if (e.keyCode == 37) { // left
			myCar.vel = -(myCar.cVel);
		}
		if (e.keyCode == 38) { // up
			myCar.oppVel += 0.4;
		}
		if (e.keyCode == 39) { // right
			myCar.vel = myCar.cVel;
		}
		if (e.keyCode == 40) { // down
			if (myCar.oppVel > myCar.initOppVel) {
				myCar.oppVel -= 0.4;
			}
		}
	}
}
document.onkeyup = function(e){
	if (!playBox.classList.contains('hidden')) {
		if (e.keyCode == 37 || e.keyCode == 39) {
			myCar.vel = 0;
		}
	}
}