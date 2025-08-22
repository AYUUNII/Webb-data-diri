function openExternal(url){
    window.open(url,'_blank');
}
let timerId=null,totalSeconds=25*60,running=!1;
function renderTimer(){
    const e=document.getElementById("time");
    if(!e)return;
    const t=Math.floor(totalSeconds/60),n=totalSeconds%60;
    e.textContent=`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")
    }
    `}
    function startTimer(){
        running||(running=!0,timerId=setInterval(()=>{
            totalSeconds<=0?(resetTimer(),0):(totalSeconds--,void renderTimer())
        },1e3))
    }function pauseTimer(){
        clearInterval(timerId),running=!1
    }function resetTimer(){
        pauseTimer(),"work"===currentMode?totalSeconds=1500:totalSeconds=300,renderTimer()
    }let currentMode="work";
    function setWork(){currentMode="work",totalSeconds=1500,renderTimer()
    }function setBreak(){
        currentMode="break",totalSeconds=300,renderTimer()
    }document.addEventListener("DOMContentLoaded",renderTimer);
