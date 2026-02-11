let list = [];

const form = document.getElementById("applicationForm");
const tableBody = document.getElementById("applicationsBody");
const msg = document.getElementById("noDataMessage");

window.onload = function () {
  let saved = localStorage.getItem("apps");
  if (saved) {
    list = JSON.parse(saved);
  }
  showData();
};

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let company = document.getElementById("companyName").value;
  let role = document.getElementById("role").value;
  let stage = document.getElementById("stage").value;
  let result = document.getElementById("result").value;
  let date = document.getElementById("appliedDate").value;

  let item = {
    id: Date.now(),
    company: company,
    role: role,
    stage: stage,
    result: result,
    date: date
  };

  list.push(item);
  localStorage.setItem("apps", JSON.stringify(list));

  form.reset();
  showData();
});

function showData() {
  tableBody.innerHTML = "";

  if (list.length === 0) {
    msg.style.display = "block";
    return;
  }

  msg.style.display = "none";

  for (let i = 0; i < list.length; i++) {
    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${list[i].company}</td>
      <td>${list[i].role}</td>
      <td>${list[i].stage}</td>
      <td>${list[i].result}</td>
      <td>${list[i].date}</td>
      <td><button onclick="removeItem(${list[i].id})">Delete</button></td>
    `;

    tableBody.appendChild(row);
  }
}

function removeItem(id) {
  list = list.filter(function (x) {
    return x.id !== id;
  });

  localStorage.setItem("apps", JSON.stringify(list));
  showData();
}
