// ---------------- script.js ----------------
display.innerHTML = `<h3>${data.title}</h3><p>${data.body}</p>`;
} else {
    display.innerHTML = `<p class='error'>XHR Error: ${xhr.status}</p>`;
}
};


xhr.onerror = () => {
    display.innerHTML = `<p class='error'>Network Error (XHR)</p>`;
};


xhr.send();
});


// Task 3: POST request
document.getElementById("postForm").addEventListener("submit", (e) => {
    e.preventDefault();


    const postData = {
        title: document.getElementById("postTitle").value,
        body: document.getElementById("postBody").value,
        userId: 1
    };


    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData)
    })
        .then(res => {
            if (!res.ok) throw new Error("Failed to create post");
            return res.json();
        })
        .then(data => {
            display.innerHTML = `<p class='success'>Post Created!</p><pre>${JSON.stringify(data, null, 2)}</pre>`;
        })
        .catch(err => {
            display.innerHTML = `<p class='error'>POST Error: ${err.message}</p>`;
        });
});


// Task 4: PUT request
document.getElementById("putForm").addEventListener("submit", (e) => {
    e.preventDefault();


    const id = document.getElementById("putId").value;
    const putData = {
        title: document.getElementById("putTitle").value,
        body: document.getElementById("putBody").value,
        userId: 1
    };


    const xhr = new XMLHttpRequest();
    xhr.open("PUT", `https://jsonplaceholder.typicode.com/posts/${id}`);
    xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");


    xhr.onload = () => {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            display.innerHTML = `<p class='success'>Post Updated!</p><pre>${JSON.stringify(data, null, 2)}</pre>`;
        } else {
            display.innerHTML = `<p class='error'>PUT Error: ${xhr.status}</p>`;
        }
    };


    xhr.onerror = () => {
        display.innerHTML = `<p class='error'>Network Error (PUT)</p>`;
    };


    xhr.send(JSON.stringify(putData));
});