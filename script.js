// LOCAL STORAGE
const browserInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language
};

localStorage.setItem("browserInfo", JSON.stringify(browserInfo));

const footer = document.getElementById("footer");

if (footer) {
    const data = JSON.parse(localStorage.getItem("browserInfo"));

    footer.innerHTML = `
        <p><strong>Browser:</strong> ${data.userAgent}</p>
        <p><strong>Platform:</strong> ${data.platform}</p>
        <p><strong>Language:</strong> ${data.language}</p>
    `;
}


// COMMENTS
fetch("https://jsonplaceholder.typicode.com/posts/2/comments")
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById("comments");

        if (!container) return;

        data.forEach(comment => {
            const div = document.createElement("div");

            div.innerHTML = `
                <p><strong>${comment.name}</strong> (${comment.email})</p>
                <p>${comment.body}</p>
                <hr>
            `;

            container.appendChild(div);
        });
    })
    .catch(error => {
        console.error(error);
    });


// MODAL
setTimeout(() => {
    const modal = document.getElementById("modal");
    if (modal) {
        modal.style.display = "block";
    }
}, 60000);

function closeModal() {
    const modal = document.getElementById("modal");
    if (modal) {
        modal.style.display = "none";
    }
}


// THEME
const hour = new Date().getHours();

if (hour >= 7 && hour < 21) {
    document.body.classList.remove("dark");
} else {
    document.body.classList.add("dark");
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}