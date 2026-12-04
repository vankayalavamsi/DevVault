const likeBtn = document.getElementById("like");
const count = document.getElementById("count");

let likes = 0;
let isLiked = false;

// Like Button Click Event
likeBtn.addEventListener("click", function () {

    if (isLiked) {

        // Unlike
        likes--;
        isLiked = false;

        likeBtn.textContent = "♡ Like";
        likeBtn.classList.remove("liked");

        likeBtn.setAttribute("aria-pressed", "false");

    } else {

        // Like
        likes++;
        isLiked = true;

        likeBtn.textContent = "♥ Liked";
        likeBtn.classList.add("liked");

        likeBtn.setAttribute("aria-pressed", "true");
    }

    // Update Like Count
    count.textContent = `${likes} ${likes === 1 ? "like" : "likes"}`;

});