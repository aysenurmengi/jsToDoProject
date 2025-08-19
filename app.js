const todoInput = document.querySelector('#todoInput');
const addButton = document.querySelector('#addTaskButton');
const todoList = document.querySelector('.list-group');
const firstCardBody = document.querySelectorAll('.card-body')[0];
const secondCardBody = document.querySelectorAll('.card-body')[1];
const allClearButton = document.querySelector('#clearButton');
const todoSearch = document.querySelector('#todoSearch');

console.log(todoSearch);


runEvents();

function runEvents() {
    addButton.addEventListener('click', addTodo);
    todoList.addEventListener('click', deleteTodos);
    allClearButton.addEventListener('click', clearAllTodos);
    todoSearch.addEventListener('keyup', searchingTodos);
}

function searchingTodos(e) {
    const filterText = e.target.value.toLowerCase();
    const todoList = document.querySelectorAll('.list-group-item');

    console.log(todoList);

    if(todoList.length > 0){ 
        todoList.forEach(function(todo) {
            if(todo.textContent.toLowerCase().trim().includes(filterText)){
                todo.setAttribute("style", "display: block;");
            }else {
                todo.setAttribute("style", "display: none !important");
            }
        })

    }else {
        showAlert("warning", "Arama işlemi için en az 1 todo giriniz.");
        return;
    }
}



function clearAllTodos(e) {
    if(todoList.children.length === 0) {
        showAlert("warning", "Silinecek görev bulunamadı.");
        return;
    }

    todoList.remove();
    e.preventDefault();
    showAlert("success", "Tüm görevler başarıyla silindi.");
    
}

function deleteTodos(e) {
  const btn = e.target.closest('.delete-item'); // Buton/ikon
  if (!btn) return; 

  e.preventDefault(); 
  
  console.log('Tıklanan element:', e.target);   // tıklanan
  
  const li = btn.closest('li'); // Liste elemanı
  console.log('Silinecek li:', li);
  
  
  li.remove();
  showAlert("success","Görev başarıyla silindi.");
  
}


function addTodo(e) {
    const todoText = todoInput.value.trim();
    if (todoText === '') {
        showAlert("warning", "Lütfen boş bırakmayınız.");
        return;
    }

    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between';
    li.textContent = todoText;
    const a = document.createElement('a');
    a.href = '#';
    a.className = 'delete-item';
    const i = document.createElement('i');
    i.className = 'fa fa-remove';

    a.appendChild(i);
    li.appendChild(a);
    todoList.appendChild(li);

    todoInput.value = '';
    todoInput.focus();

    showAlert("success", "Görev başarıyla eklendi.");
    e.preventDefault();
}


function showAlert(type, message) {
    const alert = document.createElement("div");
    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    firstCardBody.appendChild(alert);

    setTimeout(function(){
        alert.remove();
    },2500);
}

