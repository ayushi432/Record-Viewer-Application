function addStudent() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    // Validation
    if (name === "" || age === "") {
        alert("Please enter all fields");
        return;
    }

    if (age <= 0) {
        alert("Invalid Age");
        return;
    }

    let list = document.getElementById("studentList");

    let li = document.createElement("li");
    li.textContent = name + " - " + age;

    // Delete button
    let btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.style.marginLeft = "10px";

    btn.onclick = function () {
        list.removeChild(li);
    };

    li.appendChild(btn);
    list.appendChild(li);

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    
}