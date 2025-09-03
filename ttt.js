


// <!-- tic tac toe -->

let boxs=document.querySelectorAll(".box221");
let labelfortttr=document.querySelector(".boxeg231 label");
let span22=document.getElementById("span22");
let pattrens=[[1,2,3],[4,5,6],[7,8,9],
[1,4,7],[2,5,8],[3,6,9],
[1,5,9],[3,5,7]];
let currentplayer='X'
function resetbtn() {
    boxs.forEach((box)=>{
        box.textContent=""
    })
    currentplayer='X'
    span22.innerText=`Turn For:${currentplayer}`
}
function checkwinner(){
    pattrens.forEach((pattren)=>{
        let [a,b,c]=pattren
        let box1=document.querySelector(`.boxs22${a}`);
        let box2=document.querySelector(`.boxs22${b}`);
        let box3=document.querySelector(`.boxs22${c}`);
        box1=box1.textContent;
        box2=box2.textContent;
        box3=box3.textContent;
            if(box1===box2&&box2===box3){
                if(box1){
                    labelfortttr.textContent=`Winner is :${box1}`
                    resetbtn()
                    setTimeout(() => {
                        labelfortttr.textContent=``
                    }, 2000);
            }
        }
    })
}
function empty() {
    let empty="";
    boxs.forEach((box)=>{
        empty+=box.textContent
    })
    if(empty.length===9){
        resetbtn()
    }
}
Array.from(boxs).map((box)=>{
    box.addEventListener('click',()=>{
        if(box.textContent===''){
            box.textContent=currentplayer;
            currentplayer=currentplayer==='X'?'0':'X'
            span22.innerText=`Turn For:${currentplayer}`
            checkwinner();
            empty()
        }
    })
})
