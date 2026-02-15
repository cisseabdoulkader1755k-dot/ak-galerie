import {img6Array,img12Array,img24Array} from "./data.js"
const memory=document.querySelector('.memory')
const space_invader=document.querySelector('.space_invaders')
const chess=document.querySelector('.chess_game')
const break_out=document.querySelector('.break_out')
const main=document.querySelector('.main')
const allButtons=document.querySelectorAll('.memory_buttons>button')
const button6=document.querySelector('.button6')
const button12=document.querySelector('.button12')
const button24=document.querySelector('.button24')
const explication1=document.querySelector('.explication1')
const memoryImg=document.getElementById('memoryImg')
const status=document.querySelector('.status')
const memory_buttons=document.querySelector('.memory_buttons')
const explication2=document.querySelector('.explication2')
let chosenImages=[];
let chosenImageIndex=[];
let paireImages=[];
let choice=[];
const yourScore=document.getElementById('yourScore');
const yourMiss=document.getElementById('yourMiss');
const yourTries=document.getElementById('yourTries');
let miss=0;
let tries=0;
const clickSound=new Audio('./audios/computer-mouse-click.mp3')
const correctSound= new Audio('./audios/correct.mp3')
const completedSound=new Audio('./audios/completed.mp3')
const returnToMenu=document.getElementById('return')

export const  memory_game=(...imgArray)=>{
 explication2.style.display='none'

 allButtons.forEach(button=>{
    button.removeEventListener('click',select)
 })

memory.style.display='flex'
space_invader.style.display='none'
chess.style.display='none'
break_out.style.display='none'
main.style.display='none'
imgArray.sort(()=>0.5-Math.random());

for(let i=0;i<imgArray.length;i++){
    const img=document.createElement('img');
    img.setAttribute('data-id',i)
    img.setAttribute('src','./pictures/cardsback.png')
    img.setAttribute('width','178.85px')
    memory.append(img)
    

    
}

function checkImages(){
    returnToMenu.style.display='none'
    const cards=document.querySelectorAll(".memory img");
    cards[chosenImageIndex[0]].style.backgroundColor="white"
    cards[chosenImageIndex[1]].style.backgroundColor="white"
    if(chosenImageIndex[0]==chosenImageIndex[1]){
        cards[chosenImageIndex[0]].setAttribute('src','./pictures/cardsback.png');
        
    }
    
    if(chosenImages[0]==chosenImages[1]&&chosenImageIndex[0]!=chosenImageIndex[1]){
        correctSound.currentTime=0
        correctSound.play()
        cards[chosenImageIndex[0]].setAttribute('src','./pictures/white.png');
        cards[chosenImageIndex[1]].setAttribute('src','./pictures/white.png');

        memoryImg.setAttribute('src',`./pictures/${chosenImages[0]}.png`);
        memoryImg.style.display='block';
        memoryImg.style.width='204.4px'
        cards[chosenImageIndex[0]].removeEventListener('click',showImage);
        cards[chosenImageIndex[1]].removeEventListener('click',showImage);
        paireImages.push(chosenImages);
        yourScore.innerHTML=paireImages.length;
        tries=miss+paireImages.length;
        yourTries.innerHTML=tries;

        if(paireImages.length==imgArray.length/2){
          setTimeout(()=>{
            completedSound.currentTime=0
            completedSound.play()
            memory.innerHTML=''
            memory.style.background='linear-gradient(#5a8000b2,#a3d84e9e)'
            memory.innerHTML=status.innerHTML
            status.style.display='none'
            returnToMenu.style.display='inline'
            returnToMenu.addEventListener('click',backToMenu)
            memoryImg.style.display='none'
            memory.style.flexDirection='column'
            memory_buttons.style.display='flex'

            allButtons.forEach(button=>{
               button.addEventListener('click',select)
            })
             
          },200)
          
       }
        
   }
   

   else{
        cards[chosenImageIndex[0]].setAttribute('src','./pictures/cardsback.png');
        cards[chosenImageIndex[1]].setAttribute('src','./pictures/cardsback.png');
        miss+=1;
        yourMiss.innerHTML=miss
        tries=miss+paireImages.length;
        yourTries.innerHTML=tries;
   }
    chosenImages=[];
    chosenImageIndex=[];
    status.style.display='flex'
 
    memory_buttons.style.display='none'
    explication1.style.display='none'
}




function showImage(event){
    clickSound.currentTime=0
    clickSound.play()
    const imageIndex=this.getAttribute('data-id');
    this.setAttribute('src', imgArray[imageIndex].img );
    //this.style.backgroundColor="red"
    chosenImages.push(imgArray[imageIndex].name);
    chosenImageIndex.push(imageIndex);
    if(chosenImages.length===2){
        setTimeout(checkImages,500);}  
        
 }


 
const blankImages=document.querySelectorAll(".memory img");
blankImages.forEach((blankImage)=>blankImage.addEventListener('click',showImage))

}

export const select=(e)=>{
    memory.style.flexDirection='row';
    memory.innerHTML='';
    memory.style.background='linear-gradient(#f5f5f5,#f5f5f5)'
    chosenImages=[];
    chosenImageIndex=[];
    paireImages=[];
    choice=[];
    yourScore.innerHTML=paireImages.length;
    miss=0;
    tries=0;
    returnToMenu.style.display='none'
    switch(true){
       case e.currentTarget==button6:
        choice=img6Array
        break;
       case e.currentTarget==button12:
        choice=img12Array
        break;
       case e.currentTarget==button24:
        choice=img24Array
        break;
    };
     memory_game(...choice)
     
 }


 const backToMenu=()=>{
    memory.innerHTML=''
    memory.style.display='none'
    main.style.display='flex'
    returnToMenu.style.display='none'
    memory_buttons.style.display='none'
 }
