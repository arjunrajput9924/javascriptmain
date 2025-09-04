 const transtion=[]
 
 function budget(){
    let name=document.getElementById("name5").value
    let amount=document.getElementById("name4").value
    let type
    if(amount<0){
        type="expense"
    } else{
       type="income"
    }
    transtion.push({
        name : name,
        amount : amount,
        type : type
    })

    let sum=0
    let income=0
    let expense=0

    transtion.forEach((x) => {

        sum += parseInt(x.amount)
        if(x.type == "income"){
             income += parseInt(x.amount)
                     
        }
        
        else{
            expense += parseInt(x.amount)
        }
      
    })

    document.getElementById("amnt3").innerHTML = sum
    document.getElementById("amnt1").innerHTML = income
    document.getElementById("amnt2").innerHTML = expense

    let list = document.getElementById("list");
    let li = document.createElement("li")
    let text = document.createTextNode(name + " " + amount)

    li.appendChild(text)
    list.appendChild(li)

    document.getElementById("list").appendChild = list
    
 }
  
 