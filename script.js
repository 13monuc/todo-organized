
// getting elements

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("inputBtn");


// ADDING ENTER FUNCTIONALITY 
document.getElementById("todoInput").addEventListener("keydown",
    (e) =>
    {
        if(e.key === "Enter") {newTask();}
    }
)

function newTask()
{
    let text = todoInput.value;
    if(todoInput.value == "")
    {
        alert("Provide Value")
        return
    } 
    
    addTOUI(text);
}


function addTOUI(text)
{
    
    let li = document.createElement("li");
    li.textContent = text;


    // delete element
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("todoButtons")
    deleteBtn.onclick = () =>
    {
        li.remove();
    }

    // li to update

    let updateBtn = document.createElement("button");
    updateBtn.textContent = "Update";
    updateBtn.classList.add("todoButtons")
    updateBtn.onclick = () =>
    {
        let newValue = prompt("Enter New text :" ,text);
        li.firstChild.textContent = newValue;
        
    }

    // marking task done and removing it from list
    let done = document.createElement("button");
    done.textContent = "Done";
    done.onclick = (e) =>
    {
        // e.preventDefault()   
        li.classList.add("done");
        setTimeout(() => {
            li.remove();
        }, 2000);
        
        setTimeout(() => {
            alert("Thank you for using our product")
        }, 5000);
    }

    let list = document.getElementById("todoList");
    list.append(li);
    li.append(deleteBtn);
    li.append(updateBtn);
    todoInput.value = "";
    li.append( done )
    // localStorage.setItem(time, text);
    console.log(list.children.length);
}

addBtn.addEventListener("click", newTask);

function addThank()
{
    let div = document.getElementById("thank");
    div.classList.add("thankDiv")
}


// mode

function modeAdd()
{
    
    const bdElement = document.body;
    bdElement.classList.add("mode");
}
function modeToggle()
{
    
    const bdElement = document.body;
    bdElement.classList.toggle("mode");
}
function modeRemove()
{
    
    const bdElement = document.body;
    bdElement.classList.remove("mode");
}
