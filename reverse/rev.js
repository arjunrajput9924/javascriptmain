function reverse1(){
    let a=(document.getElementById("rev1").value);
    let b=a.split("").reverse().join("");


if (a==b){
    document.getElementById("ds1").innerHTML="sahi h"
}
else{
     document.getElementById("ds1").innerHTML="galat h"
}
}
