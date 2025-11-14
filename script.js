let rock=document.querySelector(".rock");
let paper=document.querySelector(".paper");
let scissors=document.querySelector(".scissors");
let moves = document.querySelectorAll(".move");
let myscore=document.querySelector(".myScore");
let compscore=document.querySelector(".compScore");
let result=document.querySelector(".result");
let yourScore=0;
let computerscore=0;



moves.forEach(move => {
  move.addEventListener("mouseover", () => {
    move.style.border = "5px solid black";
  });

  move.addEventListener("mouseout", () => {
    move.style.border = "none";
  });
});

function getRandomInt(max) {
  return Math.floor(1+Math.random() * max);
}




let playerRock=()=>{
  let compMove=getRandomInt(3);
  
  if(compMove==1){
    result.innerHTML="It's a Draw";  
  }else if(compMove==2){
    result.innerHTML="You Lost. Paper beats Rock";
    computerscore++;
    compscore.innerHTML=computerscore;
  }else{
    result.innerHTML="You Win. Rock beats scissors";  
    yourScore++;
    myscore.innerHTML=yourScore; 
  }
}
let playerPaper=()=>{
  let compMove=getRandomInt(3);
  
  if(compMove==1){
    result.innerHTML="You Win. Paper beats rock";
    yourScore++; 
    myscore.innerHTML=yourScore;
  }else if(compMove==2){
    result.innerHTML="It's a Draw";  
  }else{
    result.innerHTML="You lost. Scissors beats paper ";  
    computerscore++;
    compscore.innerHTML=computerscore;  
  }
}
let playerScissors=()=>{
  let compMove=getRandomInt(3);
  if(compMove==1){
    result.innerHTML="You lost. Rock beats Scissors";
    computerscore++;
    compscore.innerHTML=computerscore; 
  }else if(compMove==2){
    result.innerHTML="You Win. Scissors beats paper ";
    yourScore++;
    myscore.innerHTML=yourScore; 
  }else{
    result.innerHTML="It's a Draw";   
  }
}
rock.addEventListener("click",playerRock);
paper.addEventListener("click",playerPaper);
scissors.addEventListener("click",playerScissors);


