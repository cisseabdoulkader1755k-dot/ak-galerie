import { King,Queen,Rook,Pawn,Bishop,Knight } from "./data.js"
const memory=document.querySelector('.memory')
const space_invader=document.querySelector('.space_invaders')
const chess=document.querySelector('.chess_game')
const break_out=document.querySelector('.break_out')
const main=document.querySelector('.main')
const playTurn=document.querySelector('.playTurn');
const playInfo=document.querySelector('.playInfo');
const rotateBoard=document.querySelector('.rotateBoard');
const startButton=document.querySelector('.start');
const explication4=document.querySelector('.explication4');
const returnToMenu=document.getElementById('return')
const chess_go=document.querySelector('.chess_go')
const completedSound=new Audio('./audios/completed.mp3')
const failSound= new Audio('./audios/wrong.mp3')

const rotateSound=new Audio('./audios/whoosh.mp3')
rotateBoard.addEventListener('click',()=>{
  rotateSound.currentTime=0
  rotateSound.play()
  chess.classList.toggle('rotate_180')
})

export const  chess_game=()=>{

chess.classList.add('rotate_180')
memory.style.display='none'
space_invader.style.display='none'
chess.style.display='flex'
break_out.style.display='none'
main.style.display='none'

const width=8;
let draggedElement;
let startPosition;
let playerGo="white";
let opponentGo;


const initialBoard=[
    Rook, Knight,  Bishop, King, Queen, Bishop, Knight, Rook,
    Pawn,  Pawn,    Pawn,  Pawn, Pawn,  Pawn,   Pawn,   Pawn,
     "",    "",      "",    "",   "",    "",     "",     "",
     "",    "",      "",    "",   "",    "",     "",     "",
     "",    "",      "",    "",   "",    "",     "",     "",
     "",    "",      "",    "",   "",    "",     "",     "",
    Pawn,  Pawn,    Pawn,  Pawn, Pawn,  Pawn,   Pawn,   Pawn,
    Rook, Knight,  Bishop, King, Queen, Bishop, Knight, Rook
]; 


function createChess(){
    //creat chess squares
    for(let i=0;i<initialBoard.length;i++){
       const square=document.createElement('div');
       const row=Math.floor((63-i)/8)+1;
       square.classList.add('square')
       square.classList.add('beige')
       square.setAttribute('square_id',i);
       square.innerHTML=initialBoard[i];
       square.firstChild?.setAttribute('draggable',true)
       chess.appendChild(square);
        //change pieces color
       if(i<=15){
         square.firstChild.firstChild.classList.add('black');}

       if(i>=48){
         square.firstChild.firstChild.classList.add('white');}
        //decorate chess board  
       if(row%2===0){
          square.classList.add( (i%2===0)?"beige":"green" );}
       else{
        square.classList.add((i%2===0)?"green":"beige");}
    }
}

//createChess
createChess()
const squares=document.querySelectorAll('.square')
changeGo();
//reverse id
function reverseId(){
   const squares=document.querySelectorAll('.square')
   squares.forEach((square,i)=>{
        square.setAttribute('square_id',((width*width-1)-i)); 
   })
}
//revert id
function revertId(){
  const squares=document.querySelectorAll('.square')
  squares.forEach((square,i)=>{
    square.setAttribute('square_id',i);
  })
}
//change go
function changeGo(){
   rotateSound.currentTime=0
   rotateSound.play()
   chess.classList.toggle('rotate_180')
   playerGo=(playerGo==='black')?'white':'black';
   if(playerGo=='black'){
   
    revertId();
   }
   else{
    reverseId();
   }
   playTurn.textContent=playerGo=='white'?'Blanc':'Noir';
}

//drag and drop element

function dragStart(e){
     startPosition=e.target.parentNode.getAttribute('square_id');
     draggedElement=e.target;
     
         
}

function dragEnter(e){
e.preventDefault();
         
}

function dragLeave(e){
 e.preventDefault();
         
}

function dragOver(e){
 e.preventDefault();
         
}


function dragDrop(e){
e.stopPropagation();
e.preventDefault();

const correctGo=draggedElement.firstChild.classList.contains(playerGo);
const taken=e.target.classList.contains('piece');
opponentGo=(playerGo==='black')?'white':'black';
playTurn.style.color=(opponentGo==='black')?'black':'white'
const takenByOpponent=e.target.firstChild?.classList.contains(opponentGo);
const validMove=checkIfValid(e.target);
if(correctGo){
    if(takenByOpponent&&validMove){
          e.target.parentNode.appendChild(draggedElement);
          e.target.remove();
          checkForWin();
          changeGo();
          return;
    }
    if(taken&&!takenByOpponent){
      playInfo.textContent='Mauvais jeux,Vous ne pouvez pas deplacer le pion';
      setTimeout(()=>{
        failSound.currentTime=0;
        failSound.play()
      },200)
      setTimeout(()=>playInfo.textContent='',1000);
      return;
    }

    if(validMove){
          e.target.appendChild(draggedElement);
          checkForWin();
          changeGo();
          return;
    }
    else{
      playInfo.textContent='Mauvais jeux,Vous ne pouvez pas deplacer le pion';
      setTimeout(()=>{
        failSound.currentTime=0;
        failSound.play()
      },200)
      setTimeout(()=>playInfo.textContent='',1000);
    }

}
         
}
//enable drag and drop
squares.forEach((square)=>{
  square.addEventListener("dragstart",dragStart)
  square.addEventListener("dragover",dragOver)
  square.addEventListener("dragenter",dragEnter)
  square.addEventListener("dragleave",dragLeave)
  square.addEventListener("drop",dragDrop)
  // enable click fonctionality phone user
  square.addEventListener('click',dragStart)
  //square.addEventListener('click',dragDrop)
} )

//define rules
function checkIfValid(dropTarget){
  const dropTargetId=Number(dropTarget.getAttribute('square_id'))||Number(dropTarget.parentNode.getAttribute('square_id'));
  const dragTargetId=Number(startPosition);
  const pieceId=draggedElement.id;
 
  switch(pieceId){
     case'pawn':
      const pawnStartingRow=[8,9,10,11,12,13,14,15];
       if(//only forward move allowed
          pawnStartingRow.includes(dragTargetId)&&dropTargetId===2*width+dragTargetId||
          dropTargetId===width+dragTargetId||
          (dropTargetId===width+dragTargetId+1)&&document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild||
          (dropTargetId===width+dragTargetId-1)&&document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild
        ){
        return true;
       }  
     break;

    case'bishop':
    if(
       //diagonally forward right
       dropTargetId===width+dragTargetId+1||
       dropTargetId===2*width+dragTargetId+2&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild||
       dropTargetId===3*width+dragTargetId+3&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild||
       dropTargetId===4*width+dragTargetId+4&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId+3}"]`).firstChild||
       dropTargetId===5*width+dragTargetId+5&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId+4}"]`).firstChild||
       dropTargetId===6*width+dragTargetId+6&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId+4}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId+5}"]`).firstChild||
       dropTargetId===7*width+dragTargetId+7&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId+4}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId+5}"]`).firstChild&&!document.querySelector(`[square_id="${6*width+dragTargetId+6}"]`).firstChild||
       

       //diagonally forward left
       dropTargetId===width+dragTargetId-1||
       dropTargetId===2*width+dragTargetId-2&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild||
       dropTargetId===3*width+dragTargetId-3&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild||
       dropTargetId===4*width+dragTargetId-4&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId-3}"]`).firstChild||
       dropTargetId===5*width+dragTargetId-5&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId-4}"]`).firstChild||
       dropTargetId===6*width+dragTargetId-6&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId-4}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId-5}"]`).firstChild||
       dropTargetId===7*width+dragTargetId-7&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId-4}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId-5}"]`).firstChild&&!document.querySelector(`[square_id="${6*width+dragTargetId-6}"]`).firstChild||
       
       
       //diagonally backward right
       dropTargetId===-width+dragTargetId+1||
       dropTargetId===-2*width+dragTargetId+2&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild||
       dropTargetId===-3*width+dragTargetId+3&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild||
       dropTargetId===-4*width+dragTargetId+4&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId+3}"]`).firstChild||
       dropTargetId===-5*width+dragTargetId+5&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId+4}"]`).firstChild||
       dropTargetId===-6*width+dragTargetId+6&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId+4}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId+5}"]`).firstChild||
       dropTargetId===-7*width+dragTargetId+7&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId+4}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId+5}"]`).firstChild&&!document.querySelector(`[square_id="${-6*width+dragTargetId+6}"]`).firstChild||
       
       //diagonally backward left
       dropTargetId===-width+dragTargetId-1||
       dropTargetId===-2*width+dragTargetId-2&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild||
       dropTargetId===-3*width+dragTargetId-3&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild||
       dropTargetId===-4*width+dragTargetId-4&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId-3}"]`).firstChild||
       dropTargetId===-5*width+dragTargetId-5&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId-4}"]`).firstChild||
       dropTargetId===-6*width+dragTargetId-6&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId-4}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId-5}"]`).firstChild||
       dropTargetId===-7*width+dragTargetId-7&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId-4}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId-5}"]`).firstChild&&!document.querySelector(`[square_id="${-6*width+dragTargetId-6}"]`).firstChild


    ){
      return true;
    }
        
    break;

    case'knight':

    if( //forward move in L
        dropTargetId===2*width+dragTargetId+1||
        dropTargetId===2*width+dragTargetId-1||
        //backward move in L
        dropTargetId===-2*width+dragTargetId+1||
        dropTargetId===-2*width+dragTargetId-1|
        //forward move in L
        dropTargetId===width+dragTargetId+2||
        dropTargetId===width+dragTargetId-2||
        //backward move in L
        dropTargetId===-width+dragTargetId+2||
        dropTargetId===-width+dragTargetId-2
    ){
      return true;
    }
        
    break;

    case'queen':
    
    if(  //vertically forward
       dropTargetId===width+dragTargetId||
       dropTargetId===2*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild||
       dropTargetId===3*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild||
       dropTargetId===4*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId}"]`).firstChild||
       dropTargetId===5*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId}"]`).firstChild||
       dropTargetId===6*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId}"]`).firstChild||
       dropTargetId===7*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${6*width+dragTargetId}"]`).firstChild||
       

        //vertically backward
       dropTargetId===-width+dragTargetId||
       dropTargetId===-2*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild||
       dropTargetId===-3*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild||
       dropTargetId===-4*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId}"]`).firstChild||
       dropTargetId===-5*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId}"]`).firstChild||
       dropTargetId===-6*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId}"]`).firstChild||
       dropTargetId===-7*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-6*width+dragTargetId}"]`).firstChild||
       
        
        //horizontally forward
        dropTargetId===1+dragTargetId||
        dropTargetId===2+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild||
        dropTargetId===3+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild||
        dropTargetId===4+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3+dragTargetId}"]`).firstChild||
        dropTargetId===5+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4+dragTargetId}"]`).firstChild||
        dropTargetId===6+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${5+dragTargetId}"]`).firstChild||
        dropTargetId===7+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${5+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${6+dragTargetId}"]`).firstChild||
        
        //horizontally backward
        dropTargetId===-1+dragTargetId||
        dropTargetId===-2+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild||
        dropTargetId===-3+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild||
        dropTargetId===-4+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3+dragTargetId}"]`).firstChild||
        dropTargetId===-5+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4+dragTargetId}"]`).firstChild||
        dropTargetId===-6+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-5+dragTargetId}"]`).firstChild||
        dropTargetId===-7+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-5+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-6+dragTargetId}"]`).firstChild||
        
      //diagonally forward right
       dropTargetId===width+dragTargetId+1||
       dropTargetId===2*width+dragTargetId+2&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild||
       dropTargetId===3*width+dragTargetId+3&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild||
       dropTargetId===4*width+dragTargetId+4&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId+3}"]`).firstChild||
       dropTargetId===5*width+dragTargetId+5&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId+4}"]`).firstChild||
       dropTargetId===6*width+dragTargetId+6&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId+4}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId+5}"]`).firstChild||
       dropTargetId===7*width+dragTargetId+7&&!document.querySelector(`[square_id="${width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId+4}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId+5}"]`).firstChild&&!document.querySelector(`[square_id="${6*width+dragTargetId+6}"]`).firstChild||
       

       //diagonally forward left
       dropTargetId===width+dragTargetId-1||
       dropTargetId===2*width+dragTargetId-2&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild||
       dropTargetId===3*width+dragTargetId-3&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild||
       dropTargetId===4*width+dragTargetId-4&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId-3}"]`).firstChild||
       dropTargetId===5*width+dragTargetId-5&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId-4}"]`).firstChild||
       dropTargetId===6*width+dragTargetId-6&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId-4}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId-5}"]`).firstChild||
       dropTargetId===7*width+dragTargetId-7&&!document.querySelector(`[square_id="${width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId-4}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId-5}"]`).firstChild&&!document.querySelector(`[square_id="${6*width+dragTargetId-6}"]`).firstChild||
       
       
       //diagonally backward right
       dropTargetId===-width+dragTargetId+1||
       dropTargetId===-2*width+dragTargetId+2&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild||
       dropTargetId===-3*width+dragTargetId+3&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild||
       dropTargetId===-4*width+dragTargetId+4&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId+3}"]`).firstChild||
       dropTargetId===-5*width+dragTargetId+5&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId+4}"]`).firstChild||
       dropTargetId===-6*width+dragTargetId+6&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId+4}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId+5}"]`).firstChild||
       dropTargetId===-7*width+dragTargetId+7&&!document.querySelector(`[square_id="${-width+dragTargetId+1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId+2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId+3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId+4}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId+5}"]`).firstChild&&!document.querySelector(`[square_id="${-6*width+dragTargetId+6}"]`).firstChild||
       
       //diagonally backward left
       dropTargetId===-width+dragTargetId-1||
       dropTargetId===-2*width+dragTargetId-2&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild||
       dropTargetId===-3*width+dragTargetId-3&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild||
       dropTargetId===-4*width+dragTargetId-4&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId-3}"]`).firstChild||
       dropTargetId===-5*width+dragTargetId-5&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId-4}"]`).firstChild||
       dropTargetId===-6*width+dragTargetId-6&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId-4}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId-5}"]`).firstChild||
       dropTargetId===-7*width+dragTargetId-7&&!document.querySelector(`[square_id="${-width+dragTargetId-1}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId-2}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId-3}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId-4}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId-5}"]`).firstChild&&!document.querySelector(`[square_id="${-6*width+dragTargetId-6}"]`).firstChild



    
    ){
       return true;
    }

        
    break;

    case'king':
         if(
            //vertically forward
           dropTargetId===width+dragTargetId||
            //vertically backward
           dropTargetId===-width+dragTargetId||
           //horizontally forward
           dropTargetId===1+dragTargetId||
           //horizontally backward
           dropTargetId===-1+dragTargetId||
           //diagonally forward right
           dropTargetId===width+dragTargetId+1||
           //diagonally forward left
           dropTargetId===width+dragTargetId-1||
           //diagonally backward right
           dropTargetId===-width+dragTargetId+1||
           //diagonally backward left
           dropTargetId===-width+dragTargetId-1
         ){
            return true;
         }
         
        
    break;

    case'rook':
        if(
        //vertically forward
       dropTargetId===width+dragTargetId||
       dropTargetId===2*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild||
       dropTargetId===3*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild||
       dropTargetId===4*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId}"]`).firstChild||
       dropTargetId===5*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId}"]`).firstChild||
       dropTargetId===6*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId}"]`).firstChild||
       dropTargetId===7*width+dragTargetId&&!document.querySelector(`[square_id="${width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${5*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${6*width+dragTargetId}"]`).firstChild||
       

        //vertically backward
       dropTargetId===-width+dragTargetId||
       dropTargetId===-2*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild||
       dropTargetId===-3*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild||
       dropTargetId===-4*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId}"]`).firstChild||
       dropTargetId===-5*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId}"]`).firstChild||
       dropTargetId===-6*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId}"]`).firstChild||
       dropTargetId===-7*width+dragTargetId&&!document.querySelector(`[square_id="${-width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-5*width+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-6*width+dragTargetId}"]`).firstChild||
       
        
        //horizontally forward
        dropTargetId===1+dragTargetId||
        dropTargetId===2+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild||
        dropTargetId===3+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild||
        dropTargetId===4+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3+dragTargetId}"]`).firstChild||
        dropTargetId===5+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4+dragTargetId}"]`).firstChild||
        dropTargetId===6+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${5+dragTargetId}"]`).firstChild||
        dropTargetId===7+dragTargetId&&!document.querySelector(`[square_id="${1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${4+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${5+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${6+dragTargetId}"]`).firstChild||
        
        //horizontally backward
        dropTargetId===-1+dragTargetId||
        dropTargetId===-2+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild||
        dropTargetId===-3+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild||
        dropTargetId===-4+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3+dragTargetId}"]`).firstChild||
        dropTargetId===-5+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4+dragTargetId}"]`).firstChild||
        dropTargetId===-6+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-5+dragTargetId}"]`).firstChild||
        dropTargetId===-7+dragTargetId&&!document.querySelector(`[square_id="${-1+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-2+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-3+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-4+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-5+dragTargetId}"]`).firstChild&&!document.querySelector(`[square_id="${-6+dragTargetId}"]`).firstChild
        
        ){
            return true;
        }
           
    break;
    

  }
}

function checkForWin(){
    const kings=Array.from(document.querySelectorAll('#king'));
    if(!kings.some((element)=>element.firstChild.classList.contains('black'))){
         
         const squares=document.querySelectorAll('.square')
         squares.forEach((element)=>{
                element.removeEventListener("dragstart",dragStart);
                element.removeEventListener("dragover",dragOver);
                element.removeEventListener("dragenter",dragEnter);
                element.removeEventListener("dragleave",dragLeave);
                element.removeEventListener("drop",dragDrop);
                element.firstChild?.setAttribute('draggable','false');   
         })

         setTimeout(()=>{
          completedSound.currentTime=0;
          completedSound.play()
          playInfo.textContent='Le jouer blanc a gagné';
        },200)

        setTimeout(()=>{
        playInfo.textContent='';
        playTurn.textContent='';
        playTurn.style.display='none';
        playInfo.style.display='none';
        rotateBoard.style.display='none';
        returnToMenu.style.display='inline';
        returnToMenu.addEventListener('click',backToMenu)
        },1500)
      

    }

    if(!kings.some((element)=>element.firstChild.classList.contains('white'))){
        
        const squares=document.querySelectorAll('.square')
        squares.forEach((element)=>{
                element.removeEventListener("dragstart",dragStart);
                element.removeEventListener("dragover",dragOver);
                element.removeEventListener("dragenter",dragEnter);
                element.removeEventListener("dragleave",dragLeave);
                element.removeEventListener("drop",dragDrop);
                element.firstChild?.setAttribute('draggable','false');      
         })

        setTimeout(()=>{
          completedSound.currentTime=0;
          completedSound.play()
          playInfo.textContent='Le jouer noir a gagné';
        },200)

        setTimeout(()=>{
        playInfo.textContent='';
        playTurn.textContent='';
        playTurn.style.display='none';
        playInfo.style.display='none';
        rotateBoard.style.display='none';
        returnToMenu.style.display='inline';
        returnToMenu.addEventListener('click',backToMenu)
        },1500)
    
    }
}



}

export const start=(e)=>{
    chess_game()
    e.currentTarget.removeEventListener('click',start)
   
    e.currentTarget.style.display='none';
    explication4.style.display='none';
    rotateBoard.style.display='inline';
    playTurn.style.display='block';
    playInfo.style.display='block';
}

const backToMenu=(e)=>{
    chess.innerHTML=''
    chess.style.display='none'
    main.style.display='flex'
    returnToMenu.style.display='none'
    chess_go.style.display='none'
    startButton.style.display='inline'
    startButton.addEventListener('click',start)
}