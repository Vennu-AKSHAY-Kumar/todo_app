
const API = "http://localhost:3000";

function loadTasks() {
  fetch(API + "/todos")
    .then(res => res.json())
    .then(data => {
      console.log("Loaded tasks:", data);
      let list = document.getElementById("list");
      list.innerHTML = "";
      data.forEach(t => {
        console.log("Task object:", t);
        list.innerHTML += `<li>${t.task} <button onclick="deleteTask(${t.id})">Delete</button></li>`;
      });
    })
    .catch(err => console.error("Load error:", err));
}

function deleteTask(id) {
  if (!confirm("Are you sure you want to delete this task?")) return;
  
  console.log("Deleting task with id:", id);
  fetch(API + "/todos/" + id, {
    method: "DELETE",
    headers: {"Content-Type": "application/json"}
  })
  .then(res => {
    console.log("Delete response status:", res.status);
    if (res.status === 200 || res.ok) {
      console.log("Delete successful");
      loadTasks();
    } else {
      console.error("Delete failed with status", res.status);
      alert("Failed to delete - Status: " + res.status);
    }
  })
  .catch(err => {
    console.error("Delete error:", err);
    alert("Error: " + err.message);
  });
}

function addTask() {
  let task = document.getElementById("task").value;
  fetch(API + "/todos", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({task})
  }).then(() => {
    document.getElementById("task").value = "";
    loadTasks();
  });
}

loadTasks();
