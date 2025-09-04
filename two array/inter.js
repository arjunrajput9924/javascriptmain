const ar1=[];
const ar2=[];
const re=[];
 function inter1(){
    let lag=(document.getElementById("int").value);
     ar1.push(lag)
     let lag1=(document.getElementById("int1").value);
     ar2.push(lag1)
     for (let i = 0; i < ar1.length; i++) {
        for (let j = 0; j < ar2.length; j++) {
            if (ar1[i] === ar2[j]) {
                re.push(ar1[i])
              break;
            }
        }
    }
    document.getElementById("hd1").innerHTML="same = " + re
        
 }