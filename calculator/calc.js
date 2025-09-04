function display(val){
    document.getElementById("in1").value += val ;
}
function solve(){
    let x= document.getElementById("in1").value ;
    let y= eval(x)

     document.getElementById("in1").value = y ;

}
function clearscreen 
(){
     document.getElementById("in1").value = "" ;
}
function per(){
    let x=document.getElementById("in1").value ;
     let y= eval(x)

      let z= y/100

     document.getElementById("in1").value = z;
}