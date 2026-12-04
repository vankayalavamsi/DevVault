const followButton = document.querySelector(".follow-button");
const followStatus = document.querySelector(".follow-status");

let isFollowing = false;

followButton.addEventListener("click", function () {
  isFollowing = !isFollowing;

  if (isFollowing) {
    followButton.textContent = "Following";
    followButton.setAttribute("aria-pressed", "true");
    followStatus.textContent = "You are now following Maya.";
  } else {
    followButton.textContent = "Follow";
    followButton.setAttribute("aria-pressed", "false");
    followStatus.textContent = "You are no longer following Maya.";
  }
});