var getList = document.getElementById('list');

function addTodo() {
    var getInp = document.getElementById("todo");

    if (getInp.value.trim() == "") {
        alert("Please insert any value");
    } else {
        getList.innerHTML += `<li>
            <span>${getInp.value}</span>
            <button onclick="updateTodo(this)">Update</button>
            <button onclick="deleteTodo(this)">Delete</button>
        </li>`;
        
        getInp.value = '';
    }
}

function updateTodo(e) {
    var updatedValue = prompt("Enter updated value");
     e.parentNode.firstChild.textContent = updatedValue;
    }

function deleteTodo(e) {
    e.parentNode.remove();
}