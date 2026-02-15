import {Invaders_type1,Invaders_type2,Invaders_type3}from './data.js'

const container=document.querySelector('.container')
const memory=document.querySelector('.memory')
const space_invader=document.querySelector('.space_invaders')
const chess=document.querySelector('.chess_game')
const break_out=document.querySelector('.break_out')
const main=document.querySelector('.main')
const game_grid=document.querySelector('.game_grid')
const easy=document.querySelector('.easy')
const normal=document.querySelector('.normal')
const hard =document.querySelector('.hard')
const space_invaders_buttons=document.querySelector('.space_invaders_buttons')
const allButtons=document.querySelectorAll('.space_invaders_buttons>button')
const explication3=document.querySelector('.explication3')
const returnToMenu=document.getElementById('return')
const boomSound= new Audio('./audios/boom.mp3')
const shootSound= new Audio('./audios/laser.mp3')
const completedSound=new Audio('./audios/completed.mp3')
const failSound= new Audio('./audios/wrong.mp3')
const  space_invader_game=(Invaders_type)=>{

memory.style.display='none'
space_invader.style.display='flex'
chess.style.display='none'
break_out.style.display='none'
main.style.display='none'
explication3.style.display='none'
// removing already existing children
while (space_invader.firstChild) {
     space_invader.removeChild(space_invader.firstChild)
}

allButtons.forEach((button)=>{
   button.removeEventListener('click',difficulty)
})
space_invader.addEventListener('click',shoot)

const result=document.querySelector('.result');
const shooterStartPosition=855;
const boardWidth=30;
let shooterCurrentPosition=shooterStartPosition;
let direction=1;
let invaderId;
let hits=0;
let aliensRemoved=[];
let isGoingRight=true





function createSquares(){
    
    for(let i=0;i<boardWidth*boardWidth;i++){
        const square=document.createElement('div');
        square.id=i
        space_invader.append(square);
    }
}

function creatInvaders(){
        for(let i=0;i<Invaders_type.length;i++){
            if(!aliensRemoved.includes(i)){
                squares[Invaders_type[i]].classList.add('invader');}
            }           
}

function removeInvaders(){
        for(let i=0;i<Invaders_type.length;i++){
             squares[Invaders_type[i]].classList.remove('invader');  
            }
}

function moveShooter(e){
    squares[shooterCurrentPosition].classList.remove('shooter');
    switch(e.key){
        case 'ArrowLeft':
            if(shooterCurrentPosition%boardWidth!=0)shooterCurrentPosition-=1;
            break;

        case 'ArrowRight':
            if(shooterCurrentPosition%boardWidth<boardWidth-1)shooterCurrentPosition+=1;
            break;
    }

    squares[shooterCurrentPosition].classList.add('shooter');

}

const moveLeftRight=(e)=>{
  const rect=game_grid.getBoundingClientRect()
   const isInside=e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY<=rect.bottom&&e.clientY>=rect.top
   if(!isInside){
      if(e.clientX<rect.left){
         squares[shooterCurrentPosition].classList.remove('shooter');
         if(shooterCurrentPosition%boardWidth!=0)shooterCurrentPosition-=1;
         squares[shooterCurrentPosition].classList.add('shooter')
      }
      if(e.clientX>rect.right){
         squares[shooterCurrentPosition].classList.remove('shooter');
         if(shooterCurrentPosition%boardWidth<boardWidth-1)shooterCurrentPosition+=1;
         squares[shooterCurrentPosition].classList.add('shooter');

      }
   }
}


function moveInvaders(){
    //collision points
    const leftEdge=Invaders_type[0]%boardWidth===0;
    const rightEdge=Invaders_type[Invaders_type.length-1]%boardWidth===boardWidth-1
    //update Array
    removeInvaders();
    //check for right collision
    if(rightEdge &&isGoingRight){
        for(let i=0;i<Invaders_type.length;i++){
            Invaders_type[i]+=boardWidth+1;
            direction=-1
            isGoingRight=false
        }
    }
    //check for left collision
    if(leftEdge&&!isGoingRight){
        for(let i=0;i<Invaders_type.length;i++){
            Invaders_type[i]+=boardWidth-1;
            direction=1
            isGoingRight=true
        }
    }

    //change direction
    for(let i=0;i<Invaders_type.length;i++){
            Invaders_type[i]+=direction;}
     creatInvaders();
    // checkFor GameOver
    if(squares[shooterCurrentPosition].classList.contains("invader")){
            result.textContent=`ENVAHI PAR L'ENEMIE`
            clearInterval(invaderId);
            document.removeeListener('keydown',moveShooter);
            document.removeeListener('keydown',shoot);
            space_invader.removeEventListener('click',shoot);
            container.removeEventListener('click',moveLeftRight)
            setTimeout(()=>{
              failSound.currentTime=0
              failSound.play()
              result.style.display='none'
              allButtons.forEach((button)=>{
              button.addEventListener('click',difficulty)
              },200)
              returnToMenu.style.display='inline'
              returnToMenu.addEventListener('click',backToMenu)
            },1000)
            
        }
    // check For win
    if(aliensRemoved.length==Invaders_type.length){
            result.textContent=`ENEMI VAINCU`
            clearInterval(invaderId);
            document.removeEventListener('keydown',moveShooter);
            document.removeEventListener('keydown',shoot);
            space_invader.removeEventListener('click',shoot);
            container.removeEventListener('click',moveLeftRight)
            
            setTimeout(()=>{
              completedSound.currentTime=0
              completedSound.play()
              result.style.display='none'
              allButtons.forEach((button)=>{
              button.addEventListener('click',difficulty)
              },200)
              returnToMenu.style.display='inline'
              returnToMenu.addEventListener('click',backToMenu)

            },1000)
            
    }
    
     
}


function shoot(e){
       //create laser
       let laserId
       let laserCurrentPosition=shooterCurrentPosition; 
       //moving laser
       function moveLaser(){
         try {
                squares[laserCurrentPosition].classList.remove('laser');
                laserCurrentPosition-=boardWidth
                squares[laserCurrentPosition].classList.add('laser');
                //check for collision
                if(squares[laserCurrentPosition].classList.contains('invader')){
                    squares[laserCurrentPosition].classList.remove('laser');
                    squares[laserCurrentPosition].classList.remove('invader');
                    squares[laserCurrentPosition].classList.add('boom');
                    setTimeout(()=>squares[laserCurrentPosition].classList.remove('boom'),300);
                    clearInterval(laserId);
                    shootSound.pause()
                    boomSound.currentTime=0
                    boomSound.play()
                    const alien=Invaders_type.indexOf(laserCurrentPosition);
                    aliensRemoved.push(alien);
                    hits++;
                    result.textContent=hits
          }
              
         } 
         catch (error) {
            clearInterval(laserId)
         }
          
          

       }


       if(e.key==='ArrowUp'||e.currentTarget==space_invader||e.currentTarget==game_grid){
        shootSound.currentTime=0;
        shootSound.play()
        laserId= setInterval( moveLaser, 100);
       }
     
      

}

container.addEventListener('click',moveLeftRight)
result.style.display='inline'
createSquares();
const squares=Array.from(document.querySelectorAll('.space_invaders>div'));
creatInvaders();
squares[shooterCurrentPosition].classList.add('shooter');
document.addEventListener('keydown',moveShooter);
document.addEventListener('keydown',shoot);
invaderId=setInterval(moveInvaders,300);


}

export const difficulty=(e)=>{
   let Invaders_type=[]

   switch(true){
          case e.currentTarget==easy:
           Invaders_type=Invaders_type1
           break;
          case e.currentTarget==normal:
           Invaders_type=Invaders_type2
           break;
          case e.currentTarget==hard:
           Invaders_type=Invaders_type3
           break;
       };
    
    space_invader_game(Invaders_type)
    
}

const backToMenu=(e)=>{
    space_invader.innerHTML=''
    space_invader.style.display='none'
    main.style.display='flex'
    returnToMenu.style.display='none'
    space_invaders_buttons.style.display='none'
}