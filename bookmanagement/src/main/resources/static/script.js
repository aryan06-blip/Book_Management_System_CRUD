const API_URL = "http://localhost:8081/books";

window.onload = fetchBooks;

function fetchBooks() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("bookTable");
            table.innerHTML = "";

            data.forEach(book => {
                table.innerHTML += `
                    <tr>
                        <td>${book.id}</td>
                        <td>${book.title}</td>
                        <td>${book.author}</td>
                        <td>
                            <button class="delete-btn" onclick="deleteBook(${book.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;

    if (!title || !author) {
        alert("Please fill all fields");
        return;
    }

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, author })
    })
    .then(() => {
        document.getElementById("title").value = "";
        document.getElementById("author").value = "";
        fetchBooks();
    });
}

function deleteBook(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => fetchBooks());
}
