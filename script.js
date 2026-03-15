let no=document.getElementById("no");

no.addEventListener("mouseover",function(){

let x=Math.random()*window.innerWidth;
let y=Math.random()*window.innerHeight;

no.style.left=x+"px";
no.style.top=y+"px";

});

document.getElementById("yes").onclick=function(){
alert("Yay ❤️ I love you forever!");
};