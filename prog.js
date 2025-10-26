const mode=document.querySelector(".mode");
let body=document.querySelector("body");
let currMode="light";
mode.addEventListener("click",()=>{
    if(currMode==="light"){
        currMode="dark";
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else{
        currMode="light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(currMode);
});

let boxes=document.querySelectorAll(".box");
let reset=document.querySelector(".reset");
let newgame=document.querySelector(".newgame");
let msg=document.querySelector("#msg");
let newgamebtn=document.querySelector("#newgamebtn");
let turn=true;
let count=0;
const winPattern=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

const resetGame=()=>{
    turn=true;
    count=0;
    enableBoxes();
    newgame.classList.add("hide");
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const Draw=()=>{
    msg.innerText="Game is draw. Play again!";
    newgame.classList.remove("hide");
}

const showWinner=(winner)=>{
    msg.innerText=`Congratulations! Winner is ${winner}`;
    newgame.classList.remove("hide");
    disableBoxes();
}

const checkWinner=()=>{
    for(let pattern of winPattern){
        pos1= boxes[pattern[0]].innerText;
        pos2= boxes[pattern[1]].innerText;
        pos3= boxes[pattern[2]].innerText;

        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                showWinner(pos1);
                return true;
            }
        }
    }
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        count++;
    if(turn){
        turn=false;
        box.innerText="O";
    }
    else{
        turn=true;
        box.innerText="X";
    }
    box.disabled=true;
    let isWinner=checkWinner();
    if(count>=9 && !isWinner){
        Draw();
    }
});
});

newgamebtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);