
function clickme(){
  let input = document.getElementById("input");
  let ul = document.getElementById("ul");
  ul.innerHTML += `<li>${input.value}</li>`;
  input.value = "";
}

function remove(){
  let ul = document.getElementById("ul");
  let get = ul.children[ul.children.length - 1];
  get.remove();
}

function edit(){
  let ul = document.getElementById("ul");
  let get = ul.children[ul.children.length - 1];
  let mess = prompt("Edit");
  get.innerText = mess;
}






