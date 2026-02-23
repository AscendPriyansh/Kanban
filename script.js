let todo = document.querySelector("#todo");
let progress = document.querySelector("#progress");
let done = document.querySelector("#done");

//local storage
let taskData = {};

let dragElement = null;

let tasks = document.querySelectorAll(".content");

tasks.forEach(task => {
    task.addEventListener("dragstart", (e) => {
        dragElement = task;
    });
});

function drager(column) {

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("dragenter", () => {
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", () => {
        column.classList.remove("hover-over");
    });

    column.addEventListener("drop", (e) => {
        e.preventDefault();
        column.appendChild(dragElement);
        column.classList.remove("hover-over");

        [todo, progress, done].forEach(col => {
            const tasks = col.querySelectorAll(".content");
            const count = col.querySelector(".right");

            count.innerText = tasks.length;
        });
    });
}

drager(todo);
drager(progress);
drager(done);

let toggleBtn = document.querySelector("#toggle-modal");
let modal = document.querySelector(".modal");
let modalbg = document.querySelector(".modal .bg");

toggleBtn.addEventListener("click", (e)=> {
    modal.classList.add("active");
});

modalbg.addEventListener("click", ()=> {
    modal.classList.remove("active");
});


let addTaskbtn = document.querySelector("#add-new-task");

addTaskbtn.addEventListener("click", ()=> {

    let tasktitle = document.querySelector("#tasktitle").value;
    let taskdescription = document.querySelector("#taskdescription").value;

    let div = document.createElement("div");
    div.classList.add("content");
    div.setAttribute("draggable", "true");

    let h2 = document.createElement("h2");
    h2.textContent = `${tasktitle}`;
    let p = document.createElement("p");
    p.textContent = `${taskdescription}`;
    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("deleteBtn");
    deleteBtn.textContent = "Delete";

    div.append(h2);
    div.append(p);
    div.append(deleteBtn);

    document.querySelector("#todo").appendChild(div);

    [todo, progress, done].forEach(col => {
            const tasks = col.querySelectorAll(".content");
            const count = col.querySelector(".right");

            taskData[col.id] = tasks.map(t => {
                
            });

            count.innerText = tasks.length;
        });

    div.addEventListener("drag", ()=>{
        dragElement=div;
    });

    modal.classList.remove("active");
});


