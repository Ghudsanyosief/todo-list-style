const completedElement= document.querySelector("#completedElement");
const inputTodo = document.querySelector("#inputTodo");
const addBtn = document.querySelector("#addBtn");
const todoLista = document.querySelector("#todoLista");
const infoText = document.querySelector("small");
let textTodo = "";
let count = 0;
const arrayTodo = [];
//inputTodo.classList.add("inputblue");
completedElement.textContent = count  + " completed";
//inputTodo.addEventListener("click", borderBlue);
//function borderBlue(){
     
//inputTodo.setAttribute("class", "inputblue");
//}

addBtn.addEventListener("click", addList);
 function changeStatus(textTodo,status){
    let findIndex = arrayTodo.map(t => t.name).indexOf(textTodo);
    arrayTodo[findIndex].status = status;
    }
function addList(){
    infoText.textContent = "";
    textTodo = inputTodo.value;
    if(textTodo.length ==0)
   {
    infoText.textContent = "Input must not be empty";
     infoText.setAttribute("class", "textred");
     return;
   
    } 
     //textTodo.classList.remove("inputblue");
    // push objekt into array 
    const objektTodo = {name: textTodo, status: false};
    arrayTodo.push(objektTodo);
    const item = document.createElement('li');
    todoLista.appendChild(item);
    
    const textItem = document.createElement('span');
    textItem.textContent = textTodo;
    textItem.addEventListener("click", 
        function(){
           if (textItem.classList.contains("completed")) 
            {
            textItem.setAttribute("class", "");
            count--;
            completedElement.textContent = count  + " completed";
            changeStatus(textItem.textContent,false);
           }
           else
            {
            textItem.setAttribute("class", "completed");
            count++;
            completedElement.textContent = count  + " completed";
            changeStatus(textItem.textContent,true);
           }

           }
        
    );
    item.appendChild(textItem);
    const recykelBin = document.createElement('span');
    //recykelBin.innerHTML = "&#128465;";
    recykelBin.innerHTML = "🗑️";
    recykelBin.classList.add("recykelBin");
    recykelBin.addEventListener("click", function(){
        item.remove();
        let removeIndex = arrayTodo.map(t => t.name).indexOf(item.firstChild.textContent);
        if(arrayTodo[removeIndex].status == true)
        {
            count--;
            completedElement.textContent = count + "completed";
        }
        arrayTodo.splice(removeIndex,1);
        
});
    item.appendChild(recykelBin);
    inputTodo.value = "";

}

    

