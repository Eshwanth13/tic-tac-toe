let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let turnO = true;
let msginfo = document.querySelector(".msginfo");
let msg = document.querySelector(".msg");
let tie = document.querySelector(".tie");
let move = 0;
const winpatt = [
    [0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]
]
boxes.forEach((box)=>{
    box.addEventListener("click",() =>{
        console.log("BOX WAS CLICKED!");
        
        if(turnO){
            box.innerText = "X";
            turnO= false;
        }else {
            box.innerText = "O";
            turnO= true;
        }
        move++;
        box.disabled = true;
        checkwinner();
        
    }) 
    
})
const checkwinner = () =>{
    for( let pattern of winpatt){
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;
        if(val1 !==""&& val2 !==""&&val3 !==""){
            if(val1 === val2 && val2 === val3){
                console.log("WINNER",val1);
                showwinner(val1);
                disablebtn();
                
            }
        }
    }
    if(move===9){
        tied();
        disablebtn();
    }
}
const showwinner = (winner)=>{
    msg.innerText = "winner is " + winner;
    msginfo.classList.remove("hide");
    
}
const disablebtn = ()=>{
    for(box of boxes){
        box.disabled = true;
    }
}

reset.addEventListener("click",()=>{
    for(box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
    turnO = true;
    move=0;
    msginfo.classList.add("hide");
    tie.innerText="";
    ;
})
const tied = ()=>{
    tie.innerText="GAME TIED!";
    
}