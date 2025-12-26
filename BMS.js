const btn = document.getElementById("add-bookmark");
const list = document.getElementById("bookmark-list");
const nameInput = document.getElementById("bookmark-name");
const urlInput = document.getElementById("bookmark-url");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

show();

btn.onclick = () => {
  if (nameInput.value === "" || urlInput.value === "") return alert("Fill all fields");

  bookmarks.push({ name: nameInput.value, url: urlInput.value });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  nameInput.value = "";
  urlInput.value = "";
  show();
};

function show() {
  list.innerHTML = "";
  bookmarks.forEach((b, i) => {
    list.innerHTML += `
      <li>
        <a href="${b.url}" target="_blank">${b.name}</a>
        <button onclick="remove(${i})">X</button>
      </li>`;
  });
}

function remove(i) {
  bookmarks.splice(i, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  show();
}
