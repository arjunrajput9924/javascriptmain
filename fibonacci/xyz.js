function xyz(){
    let num=(document.getElementById("x1").value);
    let a=0;
    let b=1;
    let c;
    let s = [0,1]
    for(let i=2;i<num;i++){
        c=a+b;
        s.push(c)
        a=b;
        b=c;

    }
    document.getElementById("head").innerHTML="fibo ye rha="+ JSON.stringify(s.join(","));
}