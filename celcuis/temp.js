function celcuis(){
    let a=document.getElementById("in").value;
    let b= (a*9/5)+32
    document.getElementById("out").value = b
}
function farhan(){
    let a=document.getElementById("out").value;
    let b= 5/9(a-32);
    document.getElementById("in").value = b
}