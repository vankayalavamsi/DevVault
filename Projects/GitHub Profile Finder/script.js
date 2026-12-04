const usernameInput = document.getElementById("usernameInput");
const searchBtn = document.getElementById("searchBtn");
const profileResult = document.getElementById("profileResult");

async function searchProfile() {
  const username = usernameInput.value.trim();

  if (!username) {
    profileResult.innerHTML = "<p>Please enter a username.</p>";
    return;
  }

  profileResult.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
      throw new Error("GitHub user not found.");
    }

    const user = await response.json();

    profileResult.innerHTML = `
      <img src="${user.avatar_url}" alt="${user.login}" />
      <h2>${user.name || user.login}</h2>
      <p>${user.bio || "No bio available."}</p>
      <p><strong>Followers:</strong> ${user.followers}</p>
      <p><strong>Following:</strong> ${user.following}</p>
      <p><strong>Public Repositories:</strong> ${user.public_repos}</p>
      <a href="${user.html_url}" target="_blank" rel="noopener noreferrer">View GitHub Profile</a>
    `;
  } catch (error) {
    profileResult.innerHTML = `<p>${error.message}</p>`;
  }
}

searchBtn.addEventListener("click", searchProfile);

usernameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchProfile();
  }
});