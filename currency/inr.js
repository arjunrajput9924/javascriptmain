function inr(){
    let inr=document.getElementById("ay").value;
    let usd=inr/85;
    document.getElementById("ay1").value = usd;
}
function usd(){
    let inr=document.getElementById("ay1").value;
    let usd=inr*85;
    document.getElementById("ay").value = usd;
}