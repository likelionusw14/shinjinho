let input = document.querySelector("#input");
let addBtn = document.querySelector("#addBtn");
let list = document.querySelector("#list");

let allBtn = document.querySelector("#all");
let doneBtn = document.querySelector("#done");
let notDoneBtn = document.querySelector("#notDone");

let completeAllBtn = document.querySelector("#completeAll");
let count = document.querySelector("#count b");

let todos = [];
let mode = "all";

console.log("신진호 week3");

allBtn.addEventListener("click", () => {
    mode = "all";
    updateActiveButton();
    render();
});

doneBtn.addEventListener("click", () => {
    mode = "done";
    updateActiveButton();
    render();
});

notDoneBtn.addEventListener("click", () => {
    mode = "notDone";
    updateActiveButton();
    render();
});

addBtn.addEventListener("click", addTodo);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

completeAllBtn.addEventListener("click", () => {
    todos.forEach(todo => {
        todo.done = true;
    });
    render();
    input.focus();
});

function addTodo() {
    let text = input.value.trim();

    if (text === "") {
        input.focus();
        return;
    }

    todos.push({
        text: text,
        done: false
    });

    input.value = "";
    render();
    input.focus();
}

function render() {
    list.innerHTML = "";

    let filteredTodos = todos;

    let remaining = todos.filter(todo => !todo.done).length;
    count.textContent = remaining;

    if (mode === "done") {
        filteredTodos = todos.filter(todo => todo.done);
    } else if (mode === "notDone") {
        filteredTodos = todos.filter(todo => !todo.done);
    }

    filteredTodos.forEach((todo) => {
        let li = document.createElement("li");

        let check = document.createElement("div");
        check.classList.add("check");

        if (todo.done) {
            check.classList.add("checked");
            li.classList.add("done");
        }

        check.addEventListener("click", () => {
            todo.done = !todo.done;
            render();
            input.focus();
        });

        let span = document.createElement("span");
        span.textContent = todo.text;

        let delBtn = document.createElement("button");
        delBtn.textContent = "삭제";

        delBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            todos = todos.filter(t => t !== todo);
            render();
            input.focus();
        });

        li.append(check, span, delBtn);
        list.appendChild(li);
    });
}

function updateActiveButton() {
    allBtn.classList.remove("active");
    doneBtn.classList.remove("active");
    notDoneBtn.classList.remove("active");

    if (mode === "all") {
        allBtn.classList.add("active");
    } else if (mode === "done") {
        doneBtn.classList.add("active");
    } else if (mode === "notDone") {
        notDoneBtn.classList.add("active");
    }
}

render();
input.focus();