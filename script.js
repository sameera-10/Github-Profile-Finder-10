function getUser() {
    var username = document.getElementById("username").value;
    var result = document.getElementById("result");
    if (username == "") {
        alert("Enter username");
        return;
    }
    fetch("https://api.github.com/users/" + username)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.message == "Not Found") {
                result.innerHTML = "<p>User not found</p>";
            } else {
                result.innerHTML = `
                    <img src="${data.avatar_url}">
                    <h3>${data.name ? data.name : data.login}</h3>
                    <div class="info"><strong>Username:</strong> ${data.login}</div>
                    <div class="info"><strong>Bio:</strong> ${data.bio ? data.bio : "No bio available"}</div>
                    <div class="info"><strong>Public Repos:</strong> ${data.public_repos}</div>
                    <div class="info"><strong>Followers:</strong> ${data.followers}</div>
                    <div class="info"><strong>Following:</strong> ${data.following}</div>
                    <a href="${data.html_url}" target="_blank">View Profile</a>
                `;
            }
        });
}