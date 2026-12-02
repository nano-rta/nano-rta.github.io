let links = document.querySelectorAll("a");

for (let link of links) {
  link.addEventListener("click", getAuthorInfo);
}

async function getAuthorInfo() {
  var myModal = new bootstrap.Modal(document.getElementById('authorModal'));
  myModal.show();
  let url = "/api/author/" + this.id;
  let response = await fetch(url);
  let data = await response.json();
  let author = data[0];
  let info = document.querySelector("#authorInfo");
  info.innerHTML = "<h3>" + author.firstName + " " + author.lastName + "</h3>";
  info.innerHTML += "<p>Born: " + author.dob.substring(0, 10) + "</p>";
  info.innerHTML += "<p>Died: " + author.dod.substring(0, 10) + "</p>";
  info.innerHTML += "<p>Sex: " + author.sex + "</p>";
  info.innerHTML += "<p>Profession: " + author.profession + "</p>";
  info.innerHTML += "<p>Country: " + author.country + "</p>";
  info.innerHTML += "<p>" + author.biography + "</p>";
  info.innerHTML += "<img src='" + author.portrait + "' width='150'>";
}
