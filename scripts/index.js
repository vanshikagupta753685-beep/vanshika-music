
function editIncome(event) {
  if (event.key === 'Enter') {
    let inputValue = document.querySelector('.js-edit-income').value;
    document.querySelector('.js-display-income').innerText = inputValue;
    document.querySelector('.js-edit-income').value = '';
    localStorage.setItem('income', JSON.stringify(inputValue));
    let expense = document.querySelector('.js-display-expenses').innerText;
    document.querySelector('.js-display-savings').innerText = (inputValue - expense);
  }
}
document.querySelector('.js-display-income').innerText = JSON.parse(localStorage.getItem('income')) || 0;
let html = '';
let transaction = [{
  name: 'Shopping',
  amount: 2000,
  type: 'expense',
  category: 'Clothes',
  date: '2026-06-26'
},
{
  name: 'Salary',
  amount: 20000,
  type: 'income',
  category: 'job',
  date: '2026-06-27'
}];


function renderTransaction() {
  html = '';
  let totalIncome = 0;
  let totalExpenses = 0;
  let totalSavings = 0;

  transaction.forEach((source, index) => {
    if (`${source.type}` === 'income') {
      html += `<div class="fixing-element">
          <div class="style3 js-style3${index}">${source.name}</div>
          <div class="style3 js-style4${index}">+ ₹${source.amount}</div>
          <div class="style3 js-style5${index}">${source.type}</div>
          <div class="style3 js-style6${index}">${source.category}</div>
          <div class="style3 js-style7${index}">${source.date}</div>
          <div class="style3 js-style8${index}"><button onclick="editing(${index})" class="Edit">Edit</button></div>
          <div class="style3">
             <button onclick="Deleting(${index})" class="Delete">Delete</button>
          </div>
        </div>`
      totalIncome += Number(`${source.amount}`);
      totalSavings = totalIncome - totalExpenses;

    }
    else {
      html += `<div class="fixing-element">
          <div class="style3 js-style3${index}">${source.name}</div>
          <div class="style3 js-style4${index}">- ₹${source.amount}</div>
          <div class="style3 js-style5${index}">${source.type}</div>
          <div class="style3 js-style6${index}">${source.category}</div>
          <div class="style3 js-style7${index}">${source.date}</div>
          <div class="style3 js-style8${index}"><button onclick="editing(${index})" class="Edit">Edit</button></div>
          <div class="style3">
             <button onclick="Deleting(${index})" class="Delete">Delete</button>
          </div>
        </div>`
      totalExpenses += Number(`${source.amount}`);
      totalSavings = totalIncome - totalExpenses;

    }


    document.querySelector('.js-input-element').innerHTML = html;
    document.querySelector('.js-display-income').innerText = totalIncome;
    document.querySelector('.js-display-expenses').innerText = totalExpenses;
    document.querySelector('.js-display-savings').innerText = totalSavings;
  });
}
renderTransaction();

function Deleting(index) {
  transaction.splice(index, 1);
  renderTransaction();
}
function inputTransaction() {
  let input = {
    name: (document.querySelector('.js-input-name').value),
    amount: Number(document.querySelector('.js-input-amount').value),
    type: document.getElementById("select-type").value,
    category: (document.querySelector('.js-input-category').value),
    date: (document.querySelector('.js-input-date').value)
  };
  transaction.push(input);
  renderTransaction();
  document.querySelector('.js-input-name').value = '';
  document.querySelector('.js-input-amount').value = '';
  document.getElementById("select-type").value = 'income';
  document.querySelector('.js-input-category').value = '';
  document.querySelector('.js-input-date').value = '';
};
function editing(index) {
  document.querySelector(`.js-style3${index}`).innerHTML = `<input class="style3 js-result1" type="text">`;
  document.querySelector(`.js-style4${index}`).innerHTML = `<input class="style3 js-result2" type="number">`;
  document.querySelector(`.js-style5${index}`).innerHTML = ` <select class="style3" id="js-select-type">
                <option id="income" value="income">income</option>
                <option id="expense" value="expense">expense</option>
              </select>`;
  document.querySelector(`.js-style6${index}`).innerHTML = `<input class="style3 js-result3" type="text">`;
  document.querySelector(`.js-style7${index}`).innerHTML = `<input class="style3 js-result4" type="date">`;
  document.querySelector(`.js-style8${index}`).innerHTML = `<button onclick="displayEditingResult(${index})" class="Edit">Done</button>`;
}
function displayEditingResult(index) {
  transaction[index] = {
    name: document.querySelector('.js-result1').value,
    amount: Number(document.querySelector('.js-result2').value,),
    type: document.getElementById("js-select-type").value,
    category: (document.querySelector('.js-result3').value),
    date: (document.querySelector('.js-result4').value)

  }
  renderTransaction();
}
function search(event) {
  if (event.key === 'Enter') {
    let html2 = '';
    let transactionSearch = [];
    let searchValue = document.querySelector('.js-style').value;
    transaction.forEach((item) => {
      if (searchValue === `${item.name}` || searchValue === `${item.category}`) {
        transactionSearch.push(item);
      }

    });
    if (transactionSearch.length > 0) {
      transactionSearch.forEach((source, index) => {
        if (`${source.type}` === 'income') {
          html2 += `<div class="fixing-element">
          <div class="style3 js-style3${index}">${source.name}</div>
          <div class="style3 js-style4${index}">+ ₹${source.amount}</div>
          <div class="style3 js-style5${index}">${source.type}</div>
          <div class="style3 js-style6${index}">${source.category}</div>
          <div class="style3 js-style7${index}">${source.date}</div>
          <div class="style3 js-style8${index}"><button onclick="editing(${index})" class="Edit">Edit</button></div>
          <div class="style3">
             <button onclick="Deleting(${index})" class="Delete">Delete</button>
          </div>
        </div>`

        }
        else {
          html2 += `<div class="fixing-element">
          <div class="style3 js-style3${index}">${source.name}</div>
          <div class="style3 js-style4${index}">- ₹${source.amount}</div>
          <div class="style3 js-style5${index}">${source.type}</div>
          <div class="style3 js-style6${index}">${source.category}</div>
          <div class="style3 js-style7${index}">${source.date}</div>
          <div class="style3 js-style8${index}"><button onclick="editing(${index})" class="Edit">Edit</button></div>
          <div class="style3">
             <button onclick="Deleting(${index})" class="Delete">Delete</button>
          </div>
        </div>`
        }

      });
      document.querySelector('.js-input-element').innerHTML = html2;
    }
    else {
      document.querySelector('.js-input-element').innerHTML = 'NO RESULT';
    }
  }
}

function sortElements() {

  let transactionSort = [];
  let inputElement = document.getElementById('sort').value;
  if (inputElement === 'Newest') {
    for (let i = transaction.length - 1; i >= 0; i--) {
      transactionSort.push(transaction[i]);
    }
    displaySortingElement(transactionSort);
  }
  else if (inputElement === 'Oldest') {
    for (let i = 0; i < transaction.length; i++) {
      transactionSort.push(transaction[i]);
    }
    displaySortingElement(transactionSort);
  }
  else if (inputElement === 'Highest amount') {
    let maxAmount = 0;
    let temp = [];
    transaction.forEach((source, index) => {
      transactionSort[index] = transaction[index];
    })
    for (let i = 0; i < transaction.length; i++) {
      for (let j = 0; j < transaction.length - 1; j++) {
        if (Number(`${transactionSort[j + 1].amount}`) > Number(`${transactionSort[j].amount}`)) {
          temp[0] = transactionSort[j];
          transactionSort[j] = transactionSort[j + 1];
          transactionSort[j + 1] = temp[0];
        }
      }
    }




    displaySortingElement(transactionSort);
  }
  else if (inputElement === 'Lowest amount') {
    let minAmount = 0;
    transaction.forEach((source, index) => {
      transactionSort[index] = transaction[index];
    })

    let temp = [];
    for (let i = 0; i < transaction.length; i++) {
      for (let j = 0; j < transaction.length - 1; j++) {
        if (Number(`${transactionSort[j + 1].amount}`) < Number(`${transactionSort[j].amount}`)) {
          temp[0] = transactionSort[j];
          transactionSort[j] = transactionSort[j + 1];
          transactionSort[j + 1] = temp[0];
        }
      }
    }


    displaySortingElement(transactionSort);
  }






}
function displaySortingElement(transactionSort) {
  let html3 = '';
  transactionSort.forEach((source, index) => {
    if (`${source.type}` === 'income') {
      html3 += `<div class="fixing-element">
          <div class="style3 js-style3${index}">${source.name}</div>
          <div class="style3 js-style4${index}">+ ₹${source.amount}</div>
          <div class="style3 js-style5${index}">${source.type}</div>
          <div class="style3 js-style6${index}">${source.category}</div>
          <div class="style3 js-style7${index}">${source.date}</div>
          <div class="style3 js-style8${index}"><button onclick="editing(${index})" class="Edit">Edit</button></div>
          <div class="style3">
             <button onclick="Deleting(${index})" class="Delete">Delete</button>
          </div>
        </div>`

    }
    else {
      html3 += `<div class="fixing-element">
          <div class="style3 js-style3${index}">${source.name}</div>
          <div class="style3 js-style4${index}">- ₹${source.amount}</div>
          <div class="style3 js-style5${index}">${source.type}</div>
          <div class="style3 js-style6${index}">${source.category}</div>
          <div class="style3 js-style7${index}">${source.date}</div>
          <div class="style3 js-style8${index}"><button onclick="editing(${index})" class="Edit">Edit</button></div>
          <div class="style3">
             <button onclick="Deleting(${index})" class="Delete">Delete</button>
          </div>
        </div>`
    }

  });
  document.querySelector('.js-input-element').innerHTML = html3;

}
function filterElements() {
  let result = '';
  html4 = '';
  let html5 = '';
  let transactioncat = [];
  let filterValue = document.getElementById('filter').value;
  if (filterValue === 'Type') {
    html4 = ` <select id="filtertype" onchange="typeFilter()">
              <option value="Income" id="Income">Income</option>
              <option value="Expense" id="Expense">Expense</option>
            </select>`;
    document.querySelector('.js-filterInside').innerHTML = html4;
    typeFilter();
  }
  else if (filterValue === 'Category') {
    html4 = `<select id="filtercategory" class="filteringcat" onchange="typeCategory()"</select>`;

    transactioncat.push(transaction[0].category);
    for (let i = 0; i < transaction.length; i++) {


      for (let j = 0; j < transactioncat.length; j++) {

        if (transaction[i].category === transactioncat[j]) {
          result = 'true';
          break;
        }
        else {
          result = 'false';
        }
      }


      if (result === 'false') {
        transactioncat.push(transaction[i].category);

      }
      result = '';
    }
    transactioncat.forEach((source) => {
      html5 += `<option value="${source}" id="${source}">${source}</option>`;
    });

    document.querySelector('.js-filterInside').innerHTML = html4;
    document.querySelector('.filteringcat').innerHTML = html5;
    typeCategory();
  }
  else if (filterValue === 'Date-Range') {
    html4 = `FROM: <input type="date" class="js-date1" onchange="typeDate()"  required>`
    html5 = `TO: <input type="date" class="js-date2" onchange="typeDate()" required>`
    document.querySelector('.js-filterInside').innerHTML = html4;
    document.querySelector('.js-filterInside2').innerHTML = html5;

  }
}
function typeFilter() {
  let transactionfilter = [];

  let typeValue = document.getElementById('filtertype').value;
  if (typeValue === 'Income') {
    transaction.forEach((source, index) => {
      if (`${source.type}` === 'income') {
        transactionfilter.push(source);
      }
    });
    displaySortingElement(transactionfilter);
  }
  else if (typeValue === 'Expense') {
    transaction.forEach((source, index) => {
      if (`${source.type}` === 'expense') {
        transactionfilter.push(transaction[`${index}`]);
      }
    });
    displaySortingElement(transactionfilter);
  }
}
function typeCategory() {
  let transactionfilter = [];
  let typeCategory = document.getElementById('filtercategory').value;
  transaction.forEach((source) => {
    if (typeCategory === `${source.category}`) {
      transactionfilter.push(source);
    }
  });
  displaySortingElement(transactionfilter);
}
function typeDate() {
  let transactionfilter = [];
  let date1 = document.querySelector('.js-date1').value;
  let date2 = document.querySelector('.js-date2').value;
  transaction.forEach((source) => {
    let sourceDate = `${source.date}`;
    if (date1 && date2) {
      if (date1 <= date2) {
        if (sourceDate >= date1 && sourceDate <= date2) {
          transactionfilter.push(source);
        }
      }
      else {
        alert('Please Enter a Valid Date Range');
      }

    }
  }
  );
  displaySortingElement(transactionfilter);
}