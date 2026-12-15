const button = document.querySelector("button");
const repo = document.querySelector("#repo");
const statusMessage = document.querySelector('[role="status"]');

button.hidden = false;
button.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(repo.href);
    statusMessage.textContent = "Link copied.";
  } catch {
    window.getSelection().selectAllChildren(repo);
    statusMessage.textContent = "Copy the selected link manually.";
  }
});
