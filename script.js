
//dom 
const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const errorEl = document.getElementById("error");

const filterSelect = document.getElementById("filter-category");
const expensesBody = document.getElementById("expenses-body");
const totalEl = document.getElementById("total");
const highestEl = document.getElementById("highest");
const countEl = document.getElementById("count");
const emptyEl = document.getElementById("empty");
const clearAllBtn = document.getElementById("clear-all");


let expenses =[];
let lastId=0;

// id
const generateId=()=>{
  lastId+=1;
  return lastId;
}

// validate expense

function validateExpense({title,amount}){
  if(!title||!title.trim()){
    return " title is required"
  }
  if(amount===""||isNaN(amount)){
    return "amount is required"
  }
  if(Number(amount)<=0){
    return "Amount must be apositive";
  }
  return "";
}


//add expenses

function addExpense(expense){
  expenses=[...expenses,expense]
}

//delete

function deleteExpense(id){
  expenses=expenses.filter (exp=>exp.id!==id)
}

//find
 
function findExpenseById(id){
  return expenses.find(exp=>exp.id===id)
}


// filter category

function getFilteredExpenses(){
  const c =filterSelect.value;
  if(c==="All")return expenses;
  return expenses.filter(exp=>exp.category===c)
}

//total expenses

function calcTotal(list){
  let total=0;
  list.forEach(({amount}) => {
    total+=amount;
    
    
  });
  return total
}

// Highest expenses
function getHighestExpense(list){
  if(list.length===0)return null;
  return list.reduce((max,cur)=>
  cur.amount>max.amount? cur :max,list[0])
}

// render expense
function renderExpenses(list){
  expensesBody.innerHTML=""

  if(list.length===0){
    emptyEl.style.display="block";
    return;
  }
  emptyEl.style.display="none"

  const rows =list.map(exp=>{
    const{id, title, amount,category,date}=exp

    return `
    <tr>
        <td>${title}</td>
        <td>${amount} EGP</td>
        <td><span class="category-pill">${category}</span></td>
        <td>${date}</td>
        <td><button class="delete-btn" data-id="${id}">Delete</button></td>
      </tr>
    
    `
  });
  expensesBody.innerHTML=rows.join("")
}
//
function updateSummary(list){
  totalEl.textContent=`${calcTotal(list)} EGP`;
  countEl.textContent=list.length;
  const highest=getHighestExpense(list);
  highestEl.textContent=highest? `${highest.title} ${highest.amount} EGP`:"_";
}
// udate

function updateUI(){
  const filtered= getFilteredExpenses();
  renderExpenses(filtered);
  updateSummary(filtered);
}

updateUI();

// add event 
form.addEventListener('submit',(e)=>{
  e.preventDefault();

  const title=titleInput.value.trim();
  const amount= Number(amountInput.value);
  const category =categoryInput.value;
  const date= dateInput.value ;
  const expense={id:generateId(),title,amount, category,date};

  const err= validateExpense(expense);
  if(err){errorEl.textContent=err;return}
  emptyEl.textContent="";
  addExpense(expense);
  form.reset();
  dateInput.value="";
  updateUI();
})

//delet button

expensesBody.addEventListener("click", (e) => {
  const btn = e.target.closest(".delete-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const target = findExpenseById(id);
  if (!target) return;

  deleteExpense(id);
  updateUI();
});

// filter event
filterSelect.addEventListener('change', updateUI)

//clear all
clearAllBtn.addEventListener("click", () => {
  expenses = [];
  updateUI();
});

