const commentContainer = document.querySelector("#comment-section-container");
let comments = [];
let userInfo = [];
let commentDeleteId = "";
let parentComment = null;

// Gets the data from the data.json file
async function getComments() {
  const savedComments = localStorage.getItem("comments");
  if (savedComments) {
    comments = JSON.parse(savedComments);

    const response = await fetch("data.json");
    const data = await response.json();
    userInfo = data.currentUser;

    return;
  }
  const response = await fetch("data.json");

  const data = await response.json();

  comments = data.comments;
  userInfo = data.currentUser;

  return { userInfo, comments };
}

async function start() {
  const result1 = await getComments();
  const result2 = displayComments();
}

start();

// Persists to localStorage
function saveComments() {
  console.log(comments);
  localStorage.setItem("comments", JSON.stringify(comments));
}

// This is the functions that renders the data fetched from the data.json file in the UI
function displayComments() {
  commentContainer.innerHTML = "";

  // For Each comment display this
  comments.forEach((comment) => {
    if (!comment.showReplyBox && !comment.isEditing) {
      const commentHTML = `
        <div id="comment" data-id="${comment.id}">
          <div class="number">
            <img src="icon-plus.svg" alt="" class="increase" data-id="${comment.id}"/>
            <span class="zero">${comment.score}</span>
            <img src="icon-minus.svg" alt="" class="decrease" data-id="${comment.id}"/>
          </div>
          <div class="comment-area">
            <div class="top">
              <div class="pic-section">
                <img src="${comment.user.image.webp}" alt="" />
                <p>
                  <span class="bold">${comment.user.username}</span>
                  <span class="${comment.unique ? " you" : " not-you"}">you</span>
                  <span class="duration">${comment.createdAt}</span>
                </p>
              </div>
              <div class="btns">
                <button class="${comment.unique ? " delete-btn" : " not-you"}" data-id="${comment.id}">
                  <img src="icon-delete.svg" alt="" />
                  <span class="delete-btn-words" data-id="${comment.id}">Delete</span>
                </button>
                <button class="${comment.unique ? " edit-btn" : " not-you"}" data-id="${comment.id}">
                  <img src="icon-edit.svg" alt="" />
                  <span class="edit-btn-words" data-id="${comment.id}">Edit</span>
                </button>
                <button class="${!comment.unique ? " reply-btn" : " not-you"}" data-id="${comment.id}">
                  <img src="icon-reply.svg" alt="" />
                  <span class="reply-btn-words" data-id="${comment.id}">Reply</span>
                </button>
              </div>
            </div>
            <div class="bottom">
              <p>
                ${comment.content}
              </p>
            </div>
          </div>
        </div>
        
      `;
      commentContainer.innerHTML += commentHTML;
      // Display this if you are replying
    } else if (comment.showReplyBox === true) {
      const commentHTML = `
        <div id="comment" data-id="${comment.id}">
          <div class="number">
            <img src="icon-plus.svg" alt="" class="increase" data-id="${comment.id}"/>
            <span class="zero">${comment.score}</span>
            <img src="icon-minus.svg" alt="" class="decrease" data-id="${comment.id}"/>
          </div>
          <div class="comment-area">
            <div class="top">
              <div class="pic-section">
                <img src="${comment.user.image.webp}" alt="" />
                <p>
                  <span class="bold">${comment.user.username}</span>
                  <span class="${comment.unique ? " you" : " not-you"}">you</span>
                  <span class="duration">${comment.createdAt}</span>
                </p>
              </div>
              <div class="btns">
                <button class="${comment.unique ? " delete-btn" : " not-you"}" data-id="${comment.id}">
                  <img src="icon-delete.svg" alt="" />
                  <span class="delete-btn-words" data-id="${comment.id}">Delete</span>
                </button>
                <button class="${comment.unique ? " edit-btn" : " not-you"}" data-id="${comment.id}">
                  <img src="icon-edit.svg" alt="" />
                  <span class="edit-btn-words" data-id="${comment.id}">Edit</span>
                </button>
                <button class="${!comment.unique ? " reply-btn" : " not-you"}" data-id="${comment.id}">
                  <img src="icon-reply.svg" alt="" />
                  <span class="reply-btn-words" data-id="${comment.id}">Reply</span>
                </button>
              </div>
            </div>
            <div class="bottom">
              <p>
                ${comment.content}
              </p>
            </div>
          </div>
        </div>
        
      `;
      commentContainer.innerHTML += commentHTML;
      const commentTextarea = `
        <div class="add-comment-1 reply-box" data-id=${comment.id}>
          <img src="image-juliusomo.png" alt="" class="user-img" />
          <textarea
            type="text"
            name="text"
            placeholder="Add a comment..."
            class="type-area"
          ></textarea>
          <div class="reply-input-btns">
            <button class="send-btn" data-id=${comment.id}>Send</button>
            <button class="close-btn" data-id=${comment.id}>Close</button>
          </div>
        </div>
      `;
      commentContainer.innerHTML += commentTextarea;
      // Display this if you are editing
    } else if (comment.isEditing === true) {
      const editHTML = `
        <div id="comment" data-id="${comment.id}">
        <div class="number">
          <img src="icon-plus.svg" alt="" class="increase" data-id="${comment.id}"/>
          <span class="zero">${comment.score}</span>
          <img src="icon-minus.svg" alt="" class="decrease" data-id="${comment.id}"/>
        </div>
        <div class="comment-area">
          <div class="top">
            <div class="pic-section">
              <img src="${comment.user.image.webp}" alt="" />
              <p>
                <span class="bold">${comment.user.username}</span>
                <span class="${comment.unique ? " you" : " not-you"}">you</span>
                <span class="duration">${comment.createdAt}</span>
              </p>
            </div>
            <div class="btns">
              <button class="${comment.unique ? " delete-btn" : " not-you"}" data-id="${comment.id}">
                <img src="icon-delete.svg" alt="" />
                <span class="delete-btn-words" data-id="${comment.id}">Delete</span>
              </button>
              <button class="${comment.unique ? " edit-btn" : " not-you"}" data-id="${comment.id}">
                <img src="icon-edit.svg" alt="" />
                <span class="edit-btn-words" data-id="${comment.id}">Edit</span>
              </button>
              <button class="${!comment.unique ? " reply-btn" : " not-you"}" data-id="${comment.id}">
                <img src="icon-reply.svg" alt="" />
                <span class="reply-btn-words" data-id="${comment.id}">Reply</span>
              </button>
            </div>
          </div>
          <div class="edit-bottom">
            <textarea
             type="text"
             name="text"
             class="edit-input"
            >${comment.content}</textarea>
            <div class="reply-input-btns">
                <button class="update-btn" data-id= ${comment.id}>Update</button>
              <button class="close-btn" data-id= ${comment.id}>Close</button>
            </div>
          </div>
        </div>
      </div>
      `;

      commentContainer.innerHTML += editHTML;
    }

    // For Each reply display this
    comment.replies.forEach((reply) => {
      if (!reply.showReplyBox && !reply.isEditing) {
        const replyHTML = `
          <div class="nested-replies">
            <div id="reply">
              <div class="number">
                <img src="icon-plus.svg" alt="" class="increase" data-id="${reply.id}"/>
                <span class="zero">${reply.score}</span>
                <img src="icon-minus.svg" alt="" class="decrease" data-id="${reply.id}"/>
              </div>
              <div class="comment-area">
                <div class="top">
                  <div class="pic-section">
                    <img src="${reply.user.image.webp}" alt="" />
                    <p>
                      <span class="bold">${reply.user.username}</span>
                      <span class="${reply.unique ? " you" : " not-you"}">you</span>
                      <span class="duration">${reply.createdAt}</span>
                    </p>
                  </div>
                  <div class="btns">
                    <button class="${reply.unique ? " delete-btn" : " not-you"}" data-id="${reply.id}">
                      <img src="icon-delete.svg" alt="" />
                      <span class="delete-btn-words" data-id="${comment.id}">Delete</span>
                    </button>
                    <button class="${reply.unique ? " edit-btn" : " not-you"}" data-id="${reply.id}">
                      <img src="icon-edit.svg" alt="" />
                      <span class="edit-btn-words" data-id="${reply.id}">Edit</span>
                    </button>
                    <button class="${!reply.unique ? " reply-btn" : " not-you"}" data-id="${reply.id}">
                      <img src="icon-reply.svg" alt="" />
                      <span class="reply-btn-words" data-id="${reply.id}">Reply</span>
                    </button>
                  </div>
                </div>
                <div class="bottom">
                  <p>
                    <span class="tagged">@${reply.replyingTo}</span> ${reply.content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        `;
        commentContainer.innerHTML += replyHTML;
      }

      // If you are replying to a reply
      if (reply.showReplyBox === true) {
        const replyHTML = `
          <div class="nested-replies">
            <div id="reply">
              <div class="number">
                <img src="icon-plus.svg" alt="" class="increase" data-id="${reply.id}"/>
                <span class="zero">${reply.score}</span>
                <img src="icon-minus.svg" alt="" class="decrease" data-id="${reply.id}"/>
              </div>
              <div class="comment-area">
                <div class="top">
                  <div class="pic-section">
                    <img src="${reply.user.image.webp}" alt="" />
                    <p>
                      <span class="bold">${reply.user.username}</span>
                      <span class="${reply.unique ? " you" : " not-you"}">you</span>
                      <span class="duration">${reply.createdAt}</span>
                    </p>
                  </div>
                  <div class="btns">
                    <button class="${reply.unique ? " delete-btn" : " not-you"}" data-id="${reply.id}">
                      <img src="icon-delete.svg" alt="" />
                      <span class="delete-btn-words" data-id="${comment.id}">Delete</span>
                    </button>
                    <button class="${reply.unique ? " edit-btn" : " not-you"}" data-id="${reply.id}">
                      <img src="icon-edit.svg" alt="" />
                      <span class="edit-btn-words" data-id="${reply.id}">Edit</span>
                    </button>
                    <button class="${!reply.unique ? " reply-btn" : " not-you"}" data-id="${reply.id}">
                      <img src="icon-reply.svg" alt="" />
                      <span class="reply-btn-words" data-id="${reply.id}">Reply</span>
                    </button>
                  </div>
                </div>
                <div class="bottom">
                  <p>
                    <span class="tagged">@${reply.replyingTo}</span> ${reply.content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        `;
        // Append to the container
        commentContainer.innerHTML += replyHTML;
        const replyTextarea = `
          <div class="add-comment-2 reply-box" data-id= ${reply.id}>
            <img src="image-juliusomo.png" alt="" class="user-img" />
            <textarea
              type="text"
              name="text"
              placeholder="Add a comment..."
              class="type-area"
            ></textarea>
            <div class="reply-input-btns">
              <button class="send-btn" data-id= ${reply.id}>Send</button>
              <button class="close-btn" data-id= ${reply.id}>Close</button>
            </div>
          </div>
        `;

        commentContainer.innerHTML += replyTextarea;
      }

      // If you are editing your own reply
      if (reply.isEditing === true) {
        const editReplyHTML = `
          <div id="comment" data-id="${reply.id}">
          <div class="number">
            <img src="icon-plus.svg" alt="" class="increase" data-id="${reply.id}"/>
            <span class="zero" data-id="${reply.id}">${reply.score}</span>
            <img src="icon-minus.svg" alt="" class="decrease" data-id="${reply.id}"/>
          </div>
          <div class="comment-area">
            <div class="top">
              <div class="pic-section">
                <img src="${reply.user.image.webp}" alt="" />
                <p>
                  <span class="bold">${reply.user.username}</span>
                  <span class="${reply.unique ? " you" : " not-you"}">you</span>
                  <span class="duration">${reply.createdAt}</span>
                </p>
              </div>
              <div class="btns">
                <button class="${reply.unique ? " delete-btn" : " not-you"}" data-id="${reply.id}">
                  <img src="icon-delete.svg" alt="" />
                  <span class="delete-btn-words" data-id="${reply.id}">Delete</span>
                </button>
                <button class="${reply.unique ? " edit-btn" : " not-you"}" data-id="${reply.id}">
                  <img src="icon-edit.svg" alt="" />
                  <span class="edit-btn-words" data-id="${reply.id}">Edit</span>
                </button>
                <button class="${!reply.unique ? " reply-btn" : " not-you"}" data-id="${reply.id}">
                  <img src="icon-reply.svg" alt="" />
                  <span class="reply-btn-words" data-id="${reply.id}">Reply</span>
                </button>
              </div>
            </div>
            <div class="edit-bottom">
              <textarea
              type="text"
              name="text"
              class="edit-input"
              >${reply.content}</textarea>
              <div class="reply-input-btns">
                <button class="update-btn" data-id= ${reply.id}>Update</button>
                <button class="close-btn" data-id= ${reply.id}>Close</button>
              </div>
            </div>
          </div>
        </div>
        `;

        commentContainer.innerHTML += editReplyHTML;
      }
    });
  });
  saveComments();
}

// THE APP'S EVENT LISTENER
// Event Delegation concept used
commentContainer.addEventListener("click", (event) => {
  // Delete button event listener
  if (event.target.closest(".delete-btn")) {
    const deleteBtn = event.target.closest(".delete-btn");
    if (!deleteBtn) return;

    const id = deleteBtn.dataset.id;
    commentDeleteId = id;
    showDeleteModal(id);
    saveComments();
  }

  // Send button event listener
  if (event.target.closest(".send-btn")) {
    const sendBtn = event.target.closest(".send-btn");

    const replyBox = sendBtn.closest(".reply-box");
    const replyInput = replyBox.querySelector(".type-area");

    createReplies(sendBtn);
    saveComments();
  }

  // Reply button event listener
  if (event.target.closest(".reply-btn")) {
    const replyBtn = event.target.closest(".reply-btn");
    if (!replyBtn) return;

    const id = replyBtn.dataset.id;

    findItemById(id);

    displayComments();
    saveComments();
  }

  // Close button event listener
  if (event.target.closest(".close-btn")) {
    const closeBtn = event.target.closest(".close-btn");
    if (!closeBtn) return;

    const id = closeBtn.dataset.id;

    closeReplyInput(id);
    closeIsBeingEdited(id);

    displayComments();
    saveComments();
  }

  // Edit button event listener
  if (event.target.closest(".edit-btn")) {
    const editBtn = event.target.closest(".edit-btn");
    if (!editBtn) return;

    const id = editBtn.dataset.id;

    isBeingEdited(id);

    displayComments();
    saveComments();
  }

  // Update button event listener
  if (event.target.closest(".update-btn")) {
    const updateBtn = event.target.closest(".update-btn");
    if (!updateBtn) return;

    const id = updateBtn.dataset.id;

    updateComments(id, updateBtn);
    saveComments();
  }

  // Upvote button event listener
  if (event.target.closest(".increase")) {
    const increaseBtn = event.target.closest(".increase");
    const id = increaseBtn.dataset.id;
    increaseVote(id);
    saveComments();
  }

  // Downvote button event listener
  if (event.target.closest(".decrease")) {
    const decreaseBtn = event.target.closest(".decrease");
    const id = decreaseBtn.dataset.id;
    decreaseVote(id);
    saveComments();
  }
});

// Create New Comment
const createComment = document.querySelector(".create-btn");
createComment.addEventListener("click", createComments);
// Create new comment function
function createComments() {
  const input = document.querySelector(".comment-input");
  if (input.value.trim() === "") return;
  const newId = "C" + Math.floor(100000 + Math.random() * 900000);
  const newComment = {
    id: newId,
    content: input.value,
    createdAt: "Just now",
    unique: true,
    isEditing: false,
    score: 0,
    hasVoted: false,
    user: userInfo,
    replies: [],
  };

  comments.push(newComment);
  input.value = "";
  saveComments();
  console.log(localStorage.getItem("comments"));
  displayComments();
}

// Create new reply function
function createReplies(sendBtn) {
  const replyBox = sendBtn.closest(".reply-box");
  const replyInput = replyBox.querySelector(".type-area");
  if (replyInput.value.trim() === "") return;
  const parentId = replyBox.dataset.id;
  const newId = "R" + Math.floor(100000 + Math.random() * 900000);
  const newReply = {
    id: newId,
    showReplyBox: false,
    content: replyInput.value,
    createdAt: "Just now",
    unique: true,
    isEditing: false,
    score: 0,
    hasVoted: false,
    user: userInfo,
  };

  parentComment = null;

  comments.forEach((comment) => {
    // Replying directly to a comment
    if (comment.id === parentId) {
      parentComment = comment;
      newReply.replyingTo = comment.user.username;
    }

    // Replying to a reply
    comment.replies.forEach((reply) => {
      if (reply.id === parentId) {
        parentComment = comment;
        newReply.replyingTo = reply.user.username;
        reply.showReplyBox = false;
      }
    });
  });

  if (!parentComment) return;

  parentComment.replies.push(newReply);
  replyInput.value = "";
  parentComment.showReplyBox = false;
  displayComments();
  saveComments();
}

// Update the edited text function
function updateComments(id, updateBtn) {
  const updateBox = updateBtn.closest(".edit-bottom");
  const editInput = updateBox.querySelector(".edit-input");
  const newContent = editInput.value.trim();
  if (newContent === "") return;

  comments.forEach((comment) => {
    if (comment.id === id) {
      comment.content = newContent;
      comment.isEditing = false;
    }

    comment.replies.forEach((reply) => {
      if (reply.id === id) {
        reply.content = newContent;
        reply.isEditing = false;
      }
    });
  });

  displayComments();
  saveComments();
}

// Get the comment/reply/button id function
function findItemById(id) {
  comments.forEach((comment) => {
    if (comment.id === id) {
      comment.showReplyBox = true;
    }

    comment.replies.forEach((reply) => {
      if (reply.id === id) {
        reply.showReplyBox = true;
      }
    });
  });
  saveComments();
}

// Close the reply box function
function closeReplyInput(id) {
  comments.forEach((comment) => {
    if (comment.id === id) {
      comment.showReplyBox = false;
    }

    comment.replies.forEach((reply) => {
      if (reply.id === id) {
        reply.showReplyBox = false;
      }
    });
  });
}

// Tell me what is being edited function
function isBeingEdited(id) {
  comments.forEach((comment) => {
    if (comment.id === id) {
      comment.isEditing = true;
    }

    if (comment.replies) {
      comment.replies.forEach((reply) => {
        if (reply.id === id) {
          reply.isEditing = true;
        }
      });
    }
  });
  saveComments();
}

// Close the editing box
function closeIsBeingEdited(id) {
  comments.forEach((comment) => {
    if (comment.id === id) {
      comment.isEditing = false;
    }

    if (comment.replies) {
      comment.replies.forEach((reply) => {
        if (reply.id === id) {
          reply.isEditing = false;
        }
      });
    }
  });
}

// Upvote function
function increaseVote(id) {
  comments.forEach((comment) => {
    if (comment.id === id && !comment.hasVoted) {
      comment.score++;
      comment.hasVoted = true;
    }

    comment.replies.forEach((reply) => {
      if (reply.id === id && !reply.hasVoted) {
        reply.score++;
        reply.hasVoted = true;
      }
    });
  });

  displayComments();
  saveComments();
}

// Downvote function
function decreaseVote(id) {
  comments.forEach((comment) => {
    if (comment.id === id && !comment.hasVoted && comment.score > 0) {
      comment.score--;
      comment.hasVoted = true;
    }

    comment.replies.forEach((reply) => {
      if (reply.id === id && !reply.hasVoted && reply.score > 0) {
        reply.score--;
        reply.hasVoted = true;
      }
    });
  });

  displayComments();
  saveComments();
}

// Delete a user's comment or reply operation
const deleteModal = document.querySelector("#modal-container");
const cancelDelete = document.querySelector(".no-cancel-btn");
const confirmDelete = document.querySelector(".yes-delete-btn");
// Cancel delete
cancelDelete.addEventListener("click", () => {
  return (deleteModal.style.cssText = "visibility:hidden");
});
// Confirm delete
confirmDelete.addEventListener("click", () => {
  deleteModal.style.cssText = "visibility:hidden";
  if (commentDeleteId.split("")[0].toLowerCase() === "c") {
    comments = comments.filter((comment) => comment.id !== commentDeleteId);
  } else {
    comments.forEach((comment, index) => {
      const result = comment.replies.filter(
        (reply) => reply.id !== commentDeleteId,
      );
      comment.replies = result;
    });
  }
  displayComments();
  saveComments();
});
// display the delete modal
function showDeleteModal() {
  deleteModal.style.cssText = "visibility:visible";
}
