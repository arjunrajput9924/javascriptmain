const array =[];
function array1(){
    let a=(document.getElementById("q1").value);
    array.push(a);
    document.getElementById("heading1").innerHTML="array"+ array ;
    let ascending=array.sort(function(a,b)
            {return a-b});
    document.getElementById("heading2").innerHTML="assending :- "+ ascending;
    let descending=array.sort(function(a,b)
            {return b-a});
    document.getElementById("heading3").innerHTML="dessending"+ descending;
}















