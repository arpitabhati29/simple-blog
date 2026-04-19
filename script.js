let posts = JSON.parse(localStorage.getItem("posts")) || [];
let editIndex = -1;

/* Save data */
function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

/* Display all posts */
function displayPosts() {
    const postContainer = document.getElementById("posts");
    postContainer.innerHTML = "";

    posts.forEach((post, index) => {
        postContainer.innerHTML += `
            <div class="post">
                <h3>${post.title}</h3>
                <p>${post.content}</p>

                <div class="post-buttons">
                    <button onclick="editPost(${index})">Edit</button>
                    <button onclick="deletePost(${index})">Delete</button>
                </div>
            </div>
        `;
    });
}

/* Add or Update post */
function addPost() {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (title === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    if (editIndex === -1) {
        posts.push({ title, content });
    } else {
        posts[editIndex] = { title, content };
        editIndex = -1;
    }

    savePosts();
    displayPosts();

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

/* Delete post (NO POPUP) */
function deletePost(index) {
    posts.splice(index, 1);
    savePosts();
    displayPosts();
}

/* Edit post */
function editPost(index) {
    document.getElementById("title").value = posts[index].title;
    document.getElementById("content").value = posts[index].content;
    editIndex = index;
}

/* Load posts */
displayPosts();
