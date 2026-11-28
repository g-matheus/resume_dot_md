const storageKey = "resume-md-admin-users";
const userForm = document.getElementById("user-form");
const userSearch = document.getElementById("user-search");
const userQuery = document.getElementById("user-query");
const userList = document.getElementById("user-list");
const userEmpty = document.getElementById("user-empty");
const clearUsersButton = document.getElementById("clear-users");
const userNameInput = document.getElementById("user-name");
const userEmailInput = document.getElementById("user-email");

function readUsers() {
  const storedUsers = localStorage.getItem(storageKey);

  if (storedUsers === null) {
    return [];
  }

  return JSON.parse(storedUsers);
}

function renderUsers() {
  userList.innerHTML = "";
  const users = readUsers();
  const query = userQuery.value.trim().toLowerCase();
  let visibleUsers = 0;

  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const userName = user.name.toLowerCase();
    const userEmail = user.email.toLowerCase();

    if (
      query === "" ||
      userName.indexOf(query) !== -1 ||
      userEmail.indexOf(query) !== -1
    ) {
      const item = document.createElement("li");
      const name = document.createElement("span");
      const email = document.createElement("span");
      const date = document.createElement("span");
      const deleteButton = document.createElement("button");

      item.className = "user-row";
      name.textContent = user.name;
      email.textContent = user.email;
      date.textContent = new Date(user.date).toLocaleString("pt-BR");
      deleteButton.className = "button button-danger";
      deleteButton.type = "button";
      deleteButton.textContent = "Excluir usuário";
      deleteButton.addEventListener("click", function () {
        deleteUser(user.id);
      });

      item.appendChild(name);
      item.appendChild(email);
      item.appendChild(date);
      item.appendChild(deleteButton);
      userList.appendChild(item);
      visibleUsers++;
    }
  }

  if (visibleUsers === 0) {
    userEmpty.style.display = "block";
    userEmpty.textContent = query === ""
      ? "Nenhum usuário cadastrado."
      : "Nenhum usuário corresponde à pesquisa.";
  } else {
    userEmpty.style.display = "none";
  }
}

function filterUsers() {
  renderUsers();
}

function deleteUser(userId) {
  const users = readUsers();
  const remainingUsers = [];

  for (let i = 0; i < users.length; i++) {
    if (users[i].id !== userId) {
      remainingUsers.push(users[i]);
    }
  }

  localStorage.setItem(storageKey, JSON.stringify(remainingUsers));
  renderUsers();
}

userForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = userNameInput.value.trim();
  const email = userEmailInput.value.trim();
  const users = readUsers();

  users.push({
    id: `${new Date().getTime()}-${users.length}`,
    name,
    email,
    date: new Date().toISOString(),
  });
  localStorage.setItem(storageKey, JSON.stringify(users));
  userForm.reset();
  filterUsers();
});

userSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  filterUsers();
});

userQuery.addEventListener("input", filterUsers);

clearUsersButton.addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  userQuery.value = "";
  renderUsers();
});

renderUsers();