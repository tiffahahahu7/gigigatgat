const randomLink = document.querySelector("[data-random-posts]");
const postURLs = JSON.parse(randomLink.dataset.randomPosts);

function pickPost() {
  randomLink.href = postURLs[Math.floor(Math.random() * postURLs.length)];
}

pickPost();
randomLink.addEventListener("click", pickPost);
