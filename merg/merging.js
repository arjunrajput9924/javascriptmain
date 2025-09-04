const ar1=[];
const ar2=[];

function merg(){
    let a1=(document.getElementById("a1").value);
     ar1.push(a1);
    let a2=(document.getElementById("a2").value);
    ar2.push(a2);
    let a=ar1.concat(ar2)
    document.getElementById("hd").innerHTML="merged = " + a
}