const container=document.querySelector('.container')
const memory=document.querySelector('.memory')
const space_invader=document.querySelector('.space_invaders')
const chess=document.querySelector('.chess_game')
const break_out=document.querySelector('.break_out')
const main=document.querySelector('.main')
const break_out_buttons=document.querySelector('.break_out_buttons')
const explication2=document.querySelector('.explication2')
const display=document.querySelector("#h1");
const allButtons=document.querySelectorAll('.break_out_buttons>button')
const lifeCountDisplay=document.querySelector('.lifeCount')
const blockWidth=90;
const blockHeight=20;
const userStartPosition=[230,10];
const ballStartPosition=[270,40];
const boardWidth=600;
const boardHeight=564
const userWidth=100;
const userHeight=20;
const ballDiameter=20;
const returnToMenu=document.getElementById('return')
const game_grid=document.querySelector('.game_grid')
let XPosition=-2;
let YPosition=2;
let userCurrentPosition=userStartPosition;
let ballCurrentPosition=ballStartPosition;
let Timer
const impactSound=new Audio('./audios/impact.wav')
const failSound= new Audio('./audios/wrong.mp3')
const completedSound=new Audio('./audios/completed.mp3')
const life1=document.querySelector('.x1')
const life2=document.querySelector('.x2')
const life3=document.querySelector('.x3')

const  break_out_game=(life)=>{

container.addEventListener('click',moveLeftRight)
// remove existing element
const allBlocks=document.querySelectorAll('.block');
const oldUser=document.querySelector('.user')
const oldBall =document.querySelector('.ball')
if(oldUser){
    oldUser.remove();
    oldBall.remove();
    for(let i=0;i<allBlocks.length;i++){
    allBlocks[i].remove()
}
}
let score=0;
//
let lifeCount=life
lifeCountDisplay.style.display='block'
lifeCountDisplay.textContent=lifeCount
explication2.style.display='none'
allButtons.forEach(button=>{
    button.removeEventListener('click',lives)
 })

memory.style.display='none'
space_invader.style.display='none'
chess.style.display='none'
break_out.style.display='flex'
main.style.display='none'
allButtons.forEach(button=>{
    button.removeEventListener('click',lives)
 })

class Block{
    constructor(x,y){
        this.bottomLeft=[x,y];
        this.bottomRight=[x+blockWidth,y];
        this.topLeft=[x,y+blockHeight];
        this.topRight=[x+blockWidth,y+blockHeight];
        }

}
let Blocks=[
   //first row
    new Block(10,530),
    new Block(130,530),
    new Block(250,530),
    new Block(370,530),
    new Block(490,530),
    //seconde row
    new Block(10,500),
    new Block(130,500),
    new Block(250,500),
    new Block(370,500),
    new Block(490,500),
    //third row
    new Block(10,470),
    new Block(130,470),
    new Block(250,470),
    new Block(370,470),
    new Block(490,470),
    //fourth row
    new Block(10,440),
    new Block(130,440),
    new Block(250,440),
    new Block(370,440),
    new Block(490,440),

    //fifth row
    new Block(10,410),
    new Block(130,410),
    new Block(250,410),
    new Block(370,410),
    new Block(490,410),

    //sixth row
    new Block(10,380),
    new Block(130,380),
    new Block(250,380),
    new Block(370,380),
    new Block(490,380),

    //seventh row 
    new Block(10,350),
    new Block(130,350),
    new Block(250,350),
    new Block(370,350),
    new Block(490,350),
    // eighth row
    new Block(10,320),
    new Block(130,320),
    new Block(250,320),
    new Block(370,320),
    new Block(490,320),
    // nineth row
    new Block(10,290),
    new Block(130,290),
    new Block(250,290),
    new Block(370,290),
    new Block(490,290),
    // tenth row 
    new Block(10,260),
    new Block(130,260),
    new Block(250,260),
    new Block(370,260),
    new Block(490,260),
]

function createBlocks(){
      for(let i=0;i<Blocks.length;i++){
          const block=document.createElement('div');
          block.classList.add('block');
          block.style.left=Blocks[i].bottomLeft[0]+'px';
          block.style.bottom=Blocks[i].bottomLeft[1]+'px';
          break_out.appendChild(block);
      }
 
}

function drawUser(){
    user.style.left=userCurrentPosition[0]+'px';
    user.style.bottom=userCurrentPosition[1]+'px';
}

function drawBall(){
    ball.style.left=ballCurrentPosition[0]+'px';
    ball.style.bottom=ballCurrentPosition[1]+'px';
}

function moveLeftRight(e){
  const rect=game_grid.getBoundingClientRect()
  const isInside=e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY<=rect.bottom&&e.clientY>=rect.top
  if(!isInside){

    if(e.clientX<rect.left){
        if(userCurrentPosition[0]>0){
        userCurrentPosition[0]-=10;
        drawUser();
    
        } 
      }
      if(e.clientX>rect.right){
        if(userCurrentPosition[0]<(boardWidth-userWidth)){
        userCurrentPosition[0]+=10;
        drawUser();
        
        } 

    }

  }
  
}

function moveUser(e){
    switch(e.key){
        
        case 'ArrowLeft':
        if(userCurrentPosition[0]>0){
        userCurrentPosition[0]-=10;
        drawUser();
    
        }
        break;
        case 'ArrowRight':
        if(userCurrentPosition[0]<(boardWidth-userWidth)){
        userCurrentPosition[0]+=10;
        drawUser();
        
        }
        break;
    }
}

function moveBall(){
    ballCurrentPosition[0]+=XPosition;
    ballCurrentPosition[1]+=YPosition;
    drawBall();
    checkForCollision();

}

function changeDirection(){
         if(XPosition===2&&YPosition===2){
            impactSound.currentTime=0;
            impactSound.play()
            YPosition=-2;
            
            return
        }
        if (XPosition===2&&YPosition===-2){
            impactSound.currentTime=0;
            impactSound.play()
            XPosition=-2
            return
        }
        if(XPosition===-2&&YPosition===-2){
            impactSound.currentTime=0;
            impactSound.play()
            YPosition=2;
            return
        }
        if(XPosition===-2&&YPosition===2){
            impactSound.currentTime=0;
            impactSound.play()
            XPosition=2;
            return
        }
        

}
 
function checkForCollision(){
       
      for(let i=0;i<Blocks.length;i++){
          if(ballCurrentPosition[0]>Blocks[i].bottomLeft[0]
            &&ballCurrentPosition[0]<Blocks[i].bottomRight[0]
            &&(ballCurrentPosition[1]+ballDiameter)>Blocks[i].bottomLeft[1]
            &&ballCurrentPosition[1]<Blocks[i].topLeft[1]
            )
            { 
            const allBlocks=document.querySelectorAll('.block');
            allBlocks[i].classList.remove('block')
            Blocks.splice(i,1)
            changeDirection()
            score++
            display.innerHTML=score
            if(Blocks.length==0){
                display.innerHTML='Gagné'
                clearInterval(Timer)
                document.removeEventListener('keydown',moveUser);
                setTimeout(()=>{
                    completedSound.currentTime=0;
                    completedSound.play();
                    lifeCountDisplay.style.display='none'
                    returnToMenu.style.display='inline'
                    returnToMenu.addEventListener('click',backToMenu)
                },200)
            }
            }
            
      }

      
      if(ballCurrentPosition[1]<(userCurrentPosition[1]+userHeight)&&
         ballCurrentPosition[1]>userCurrentPosition[1]&&
         ballCurrentPosition[0]>userCurrentPosition[0]&&
         ballCurrentPosition[0]<(userCurrentPosition[0]+userWidth)){
            changeDirection();
      }

      if(ballCurrentPosition[0]>=(boardWidth-ballDiameter)||
         ballCurrentPosition[1]>=(boardHeight-ballDiameter)||
         ballCurrentPosition[0]<=0){
           changeDirection();
      }

      //Game over
      if(ballCurrentPosition[1]<=0){
        lifeCount-=1
        lifeCountDisplay.textContent=lifeCount
        changeDirection();

            if(lifeCount==0){
            document.removeEventListener('keydown',moveUser)
            clearInterval(Timer);
            display.innerHTML='perdu';
            setTimeout(()=>{
            failSound.currentTime=0;
            failSound.play();   
            allButtons.forEach(button=>{
             button.addEventListener('click',lives)
            });
            lifeCountDisplay.style.display='none'
            returnToMenu.style.display='inline'
            returnToMenu.addEventListener('click',backToMenu)
            //lifeCountDisplay.style.display='none'
            },200)
        
            }
        
      }
      
    

}


createBlocks();


//create user
const user=document.createElement('div');
user.classList.add('user');
drawUser();
break_out.append(user);

//creat ball
const ball=document.createElement('div');
ball.classList.add('ball');
drawBall();
break_out.append(ball);

//move user
document.addEventListener('keydown',moveUser);
//move ball
Timer=setInterval(moveBall,20)

}

export const lives=(e)=>{
let life
switch(true){
       case e.currentTarget==life1:
        life=5
        break;
       case e.currentTarget==life2:
        life=10
        break;
       case e.currentTarget==life3:
        life=15
        break;
    };
break_out_game(life)

}

 const backToMenu=()=>{
    break_out.innerHTML=''
    break_out.style.display='none'
    main.style.display='flex'
    returnToMenu.style.display='none'
    break_out_buttons.style.display='none'
 }