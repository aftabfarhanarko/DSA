

console.log("Hello");

setTimeout(()=>{
  console.log("OKKKK");
  
},1000);

let count =  0;

const id =  setInterval(()=> {
    count++;
     console.log("JS");
    console.log(count);

    if(count === 4){
        console.log("JS");
        clearInterval(id)
    }
    
}, 1000)


console.log("No");
