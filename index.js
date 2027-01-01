for (const course of courses) {
  let text = course.name;
  for (const item of course.study) {
    text += " " + item.name;
  }
  for (const item of course.practice) {
    text += " " + item.name;
  }
  const li = document.createElement("li");
  li.dataset.search = text;
  const a = document.createElement("a");
  a.textContent = course.name;
  a.href = "course.html?id=" + course.id;
  li.append(a);
  document.querySelector("#list-" + course.year + "-" + course.semester).append(li);
}

const search = document.querySelector("#search");

search.addEventListener("input", () => {
  for (const li of document.querySelectorAll("li")) {
    li.hidden = !li.dataset.search.includes(search.value);
  }
});