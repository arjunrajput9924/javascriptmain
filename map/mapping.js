const maping = [];
function map(){
    let a=(document.getElementById("i1").value);
    maping.push(a);
    let a1=maping.map((nextvalue) => nextvalue * 2);
    document.getElementById("b1").innerHTML="dbl value =" + a1
}