var form = document.getElementById('task-form');
var input = document.getElementById('task-input');
var taskList = document.getElementById('task-list');
var emptyMsg = document.getElementById('empty-msg');
function updateEmptyMsg() {
    if (taskList.children.length == 0) {
        emptyMsg.classList.remove('hidden');
    } else {
        emptyMsg.classList.add('hidden');
    }
}
function createTask(text) {
    var li = document.createElement('li');
    var span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = text;
    var btnDone = document.createElement('button');
    btnDone.className = 'btn-done';
    btnDone.textContent = '✓';
    btnDone.addEventListener('click', function() {
        li.classList.toggle('done');
    });
    var btnDelete = document.createElement('button');
    btnDelete.className = 'btn-delete';
    btnDelete.textContent = '✕';
    btnDelete.addEventListener('click', function() {
        li.remove();
        updateEmptyMsg();
    });
    li.appendChild(span);
    li.appendChild(btnDone);
    li.appendChild(btnDelete);
    return li;
}
form.addEventListener('submit', function(e) {
    e.preventDefault();
    var text = input.value;
    if (text == "") {
        return;
    }
    var task = createTask(text);
    taskList.appendChild(task);
    input.value = '';
    input.focus();
    updateEmptyMsg();
});
updateEmptyMsg();
