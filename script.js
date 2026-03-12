
const button = document.getElementById("loadRepos");
const repoList = document.getElementById("repoList");

button.addEventListener("click", function(){

fetch("https://api.github.com/users/Lemahellali/repos")
.then(response => response.json())
.then(data => {

repoList.innerHTML = "";

data.forEach(function(repo){

const li = document.createElement("li");

const title = document.createElement("h3");
title.textContent = repo.name;

const link = document.createElement("a");
link.href = repo.html_url;
link.textContent = "View on GitHub";
link.target = "_blank";

const desc = document.createElement("p");
desc.textContent = repo.description || "No description";

li.appendChild(title);
li.appendChild(desc);
li.appendChild(link);

repoList.appendChild(li);

});

});
});
const quoteBtn = document.getElementById("loadQuote");
const quoteText = document.getElementById("quoteText");

quoteBtn.addEventListener("click", function(){

fetch("https://api.adviceslip.com/advice")
  .then(response => response.json())
  .then(data => {
    document.getElementById("quoteText").textContent = data.slip.advice;
  });
});