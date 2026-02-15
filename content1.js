import { difficulty} from "./space_invader_game.js"
import { start} from "./chess_game.js"
import { lives } from "./break_out_game.js"
import { select } from "./memory_game.js"

const memory=document.querySelector('.option.first')
const space_invader=document.querySelector('.option.second')
const chess=document.querySelector('.option.third')
const break_out=document.querySelector('.option.fourth')
const option1Buttons=document.querySelectorAll('.memory_buttons>button')
const option2Buttons=document.querySelectorAll('.break_out_buttons>button')
const option3Buttons=document.querySelectorAll('.space_invaders_buttons>button')
const option4Button=document.querySelector('.start')
const explication1=document.querySelector('.explication1')
const explication2=document.querySelector('.explication2')
const explication3=document.querySelector('.explication3')
const explication4=document.querySelector('.explication4')
const memory_buttons=document.querySelector('.memory_buttons')
const break_out_buttons=document.querySelector('.break_out_buttons')
const space_invaders_buttons=document.querySelector('.space_invaders_buttons')
const chess_go=document.querySelector('.chess_go')

 option1Buttons.forEach((button)=>{
   button.addEventListener('click',select);
 })
 
 option2Buttons.forEach((button)=>{
    button.addEventListener('click',lives)
 })

 option3Buttons.forEach((button)=>{
    button.addEventListener('click',difficulty)
 })

 option4Button.addEventListener('click',start)

memory.addEventListener('click',()=>{

    break_out_buttons.style.display='none'
    memory_buttons.style.display='flex'
    space_invaders_buttons.style.display='none'
    chess_go.style.display='none'
    explication1.style.display='block'
    explication2.style.display='none'
    explication3.style.display='none'
    explication4.style.display='none'
})
space_invader.addEventListener('click',()=>{
    memory_buttons.style.display='none'
    space_invaders_buttons.style.display='flex'
    break_out_buttons.style.display='none'
    chess_go.style.display='none'
    explication3.style.display='block'
    explication2.style.display='none'
    explication1.style.display='none'
    explication4.style.display='none'
   
})

chess.addEventListener('click',()=>{
    memory_buttons.style.display='none'
    chess_go.style.display='flex'
    break_out_buttons.style.display='none'
    space_invaders_buttons.style.display='none'

    explication4.style.display='block'
    explication2.style.display='none'
    explication1.style.display='none'
    explication3.style.display='none'
})

break_out.addEventListener('click',()=>{
    memory_buttons.style.display='none'
    break_out_buttons.style.display='flex'
    space_invaders_buttons.style.display='none'
    chess_go.style.display='none'
    explication2.style.display='block'
    explication1.style.display='none'
    explication3.style.display='none'
    explication4.style.display='none'
})