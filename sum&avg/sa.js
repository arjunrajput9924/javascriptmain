const ard=[]

function sum(){
    let a = document.getElementById("art").value;
    ard.push(a);

    document.getElementById("h1").innerHTML="number" + ard ;

    let sum = 0;

    // ard.forEach((x) => {
    //     sum += parseInt(x);
    // });

    for(let i = 0; i<ard.length;i++){
        sum += parseInt(ard[i])
    }

    let av = sum / ard.length

    console.log(sum);
    console.log(av);


}