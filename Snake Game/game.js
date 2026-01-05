const playBoard=document.querySelector(".playBoard");
let scoreElement=document.querySelector(".score");
let highScoreElement=document.querySelector(".highScore");
const controls=document.querySelectorAll(".controls i");

let gameOver=false
let foodX, foodY;
let snakeX=5, snakeY=10;
let snakebody=[];
let velocityX=0, velocityY=0;
let setIntervalId;
let score=0;

//retrieve high score from local storage
let highScore=localStorage.getItem("high-score") || 0;

const ChangeDirection=(e)=>{
    if(e.key==="ArrowUp" && velocityY!=1){
        velocityX=0;
        velocityY=-1;
    }else if(e.key==="ArrowDown" && velocityY!=-1){
        velocityX=0;
        velocityY=1;
    }else if(e.key==="ArrowLeft" && velocityX!=1){
        velocityX=-1;
        velocityY=0;
    }else if(e.key==="ArrowRight" && velocityX!=-1){
        velocityX=1;
        velocityY=0;
    }
    initGame();
}

controls.forEach(key=>{
    key.addEventListener("click",()=>{
        ChangeDirection({key: key.dataset.key});
    }); 
});
const ChangeFoodPosition=()=>{
    foodX=Math.floor(Math.random()*30)+1;
    foodY=Math.floor(Math.random()*30)+1;

}

const handlegameOver=()=>{
    clearInterval(setIntervalId);
    alert("Game Over! Press OK to restart the game.");
    location.reload();
}


const initGame=() =>{
    if(gameOver){ return handlegameOver();}
    let htmlmarkup=`<div class="food" style="grid-area: ${foodY} / ${foodX}"></div>`;

    if(snakeX===foodX && snakeY===foodY){
        ChangeFoodPosition();
        snakebody.push([foodX,foodY]);//push food position tosnake body
        score++;


        highScore= score>=highScore ? score:highScore;
        localStorage.setItem("high-score",highScore);
        scoreElement.innerText=`Score: ${score}`;
        highScoreElement.innerText=`High Score: ${highScore}`;
    }

    //moving the snake body
    for(let i=snakebody.length-1;i>0;i--){
        //shifting the value of each element to the previous element
        snakebody[i]=snakebody[i-1];
    }

    snakebody[0]=[snakeX,snakeY];//setting first element of snake body to current snake position

    //upading snake head positon
    snakeX +=velocityX;
    snakeY +=velocityY;

    if(snakeX <=0 ||snakeX >30 || snakeY <=0 || snakeY >30 ){
        gameOver=true;
    }

//display snake body  
    for(let i=0;i<snakebody.length;i++){
    htmlmarkup +=`<div class="head" style="grid-area: ${snakebody[i][1]} / ${snakebody[i][0]}"></div>`;
    if(i!==0 && snakebody[0][1]===snakebody[i][1] && snakebody[0][0]===snakebody[i][0]){
        gameOver=true;
    }
    }
    playBoard.innerHTML=htmlmarkup;
}
ChangeFoodPosition();
setIntervalId=setInterval(initGame,100);
document.addEventListener("keydown",ChangeDirection);
