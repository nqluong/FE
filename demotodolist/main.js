const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const todoInfo = document.getElementById("todo-info");
const clearBtn = document.getElementById("clear-btn");
const validation = document.getElementById("validation");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
let draggedElement = null;
let tasks = [];

function updateCount() {
    const count = tasks.length;
    if (count === 0) {
        todoList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <p>Chưa có công việc nào. Hãy thêm công việc mới!</p>
            </div>
        `;
    }
    todoInfo.innerText = `Bạn có ${count} công việc cần xử lý`;
}

function onChangeInput() {
    validation.innerText = "";
}

function addTask() {
    const value = input.value.trim();
    if (value == "") {
        validation.innerText = "Giá trị nhập vào không được để trống";
        return;
    }

    if (tasks.includes(value)) {
        validation.innerText = "Công việc này đã tồn tại";
        return;
    }
    if (tasks.length === 0) {
        todoList.innerHTML = "";
    }

    const div = document.createElement("div");
    div.className = "todo-app__item";

    const dragHandle = document.createElement("i");
    dragHandle.className = "fas fa-grip-vertical drag-handle";

    const task = document.createElement("p");
    task.className = "todo-app__display";
    task.innerText = value;

    const icon = document.createElement("i")
    icon.className = "fa-solid fa-trash icon-trash";

    icon.addEventListener("click", function () {
        div.remove();
        tasks = tasks.filter(t => t !== value);
        updateCount();
    });

    div.appendChild(dragHandle);
    div.appendChild(task);
    div.appendChild(icon);
    todoList.appendChild(div);

    addDragListeners(div);
    tasks.push(value);

    updateCount();
    input.value = "";
    validation.innerText = "";
}

function addDragListeners(div) {
    div.setAttribute('draggable', 'true');

    div.addEventListener('dragstart', function (e) {
        draggedElement = div;
        div.classList.add('dragging');
    });

    div.addEventListener('dragend', function () {
        div.classList.remove('dragging');
        document.querySelectorAll('.todo-app__item').forEach(item => {
            item.classList.remove('drag-over');
        });
    });

    div.addEventListener('dragover', function (e) {
        e.preventDefault();
        if (draggedElement !== div) {
            div.classList.add('drag-over');
        }
    });

    div.addEventListener('dragleave', function () {
        div.classList.remove('drag-over');
    });

    div.addEventListener('drop', function (e) {
        e.preventDefault();
        div.classList.remove('drag-over');

        if (draggedElement !== div && draggedElement) {
            const allItems = [...todoList.children];
            const draggedIndex = allItems.indexOf(draggedElement);
            const targetIndex = allItems.indexOf(div);

            if (draggedIndex < targetIndex) {
                div.parentNode.insertBefore(draggedElement, div.nextSibling);
            } else {
                div.parentNode.insertBefore(draggedElement, div);
            }

        }
    });
}

function searchTasks() {
    console.log("Searching...");
    const searchValue = searchInput.value.trim().toLowerCase();
    const items = todoList.querySelectorAll('.todo-app__item');
    if (searchValue === "") {
        items.forEach(item => item.style.display = "");
        return;
    }

    let foundCount = 0;
    items.forEach(item => {
        const text = item.querySelector('.todo-app__display').innerText.toLowerCase();
        if (text.includes(searchValue)) {
            item.style.display = "";
            foundCount++;
        } else {
            item.style.display = "none";
        }
    });

    if (foundCount === 0) {
        todoList.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-search"></i>
            <p>Không tìm thấy công việc nào phù hợp</p>
        </div>
    `;
    }

    updateCount();
}

function clearAll() {
    todoList.innerHTML = "";
    tasks = [];
    searchInput.value = "";
    updateCount();
}


updateCount();

