const numbers1 = [];

function even() {
    let input = document.getElementById("vi").value;
    let parts = input.split(',');

    for (let i = 0; i < parts.length; i++) {
        let num = parseInt(parts[i]);
       
            numbers1.push(num);
        
    }
    document.getElementById("odd1").innerHTML = "Numbers => " + numbers1;

    
    let evenNumbers = numbers1.filter((x) => x % 2 == 0);

     document.getElementById("odd2").innerHTML = "Even => " + evenNumbers;
     
    let oddNumbers = numbers1.filter((x) => x % 2 !== 0);
   
    document.getElementById("odd3").innerHTML = "Odd => " + oddNumbers;
}
