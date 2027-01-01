const id = new URLSearchParams(location.search).get("id");
const course = courses.find((c) => c.id === id);

document.title = course.name;
document.querySelector("#course-name").textContent = course.name;
document.querySelector("#course-card").className = "year-" + course.year;

for (const item of course.study) {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.textContent = item.name;
  a.href = item.link;
  li.append(a);
  document.querySelector("#study-list").append(li);
}

for (const item of course.practice) {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.textContent = item.name;
  a.href = item.link;
  li.append(a);
  document.querySelector("#practice-list").append(li);
}