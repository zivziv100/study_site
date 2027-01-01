for (const course of courses) {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.textContent = course.name;
  a.href = "course.html?id=" + course.id;
  li.append(a);
  document.querySelector("#list-" + course.year + "-" + course.semester).append(li);
}