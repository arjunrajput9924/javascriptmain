 const numbers1 =[];
function duplicate(){
   
    let b=(document.getElementById("user").value)
     let parts = b.split(',');

    for (let i = 0; i < parts.length; i++) {
        let num = parts[i];
       
            numbers1.push(num);
        
    }
       document.getElementById("h3").innerHTML = "Numbers => " +  numbers1;
;
     let a=[... new Set(numbers1)]
 

    
    document.getElementById("h4").innerHTML="duplicate h guru" + a
    
}