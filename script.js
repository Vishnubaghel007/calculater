let string = "";

let buttons = document.querySelectorAll("button");

Array.from(buttons).forEach((button)=>{
    button.addEventListener('click', (e) =>{
        if(e.target.closest("button").classList.contains("del")) {
            string = string.slice(0, -1);
            document.querySelector('input').value = string;
        }
        if(e.target.innerHTML == '='){
        try{
       string = eval(string);
       document.querySelector('input').value = string;
        } catch {
            document.querySelector('input').value = "Error";
            string = "";
        }
       }else {
        console.log(e.target);
        string = string + e.target.innerHTML;
        document.querySelector('input').value = string;
       } 
        if(e.target.innerHTML == 'CE'){
         e.preventDefault();
        string = "";
       }
       
       
    })

})

  document.addEventListener('keydown', (e) => {
     if (e.key === "Enter") {
        e.preventDefault();
        try {
            string = eval(string);
            document.querySelector('input').value = string;
        } catch {
            document.querySelector('input').value = "Error";
            string = "";
        }
        return;
    }
    if(e.key === "Backspaace") {
         string = string.slice(0, -1);
            document.querySelector('input').value = string;
    }
    if (!/[0-9+\-*/.%]/.test(e.key)) {
        e.preventDefault();
          return;
    }
   
        e.preventDefault();
    string += e.key;
    document.querySelector('input').value = string;
});