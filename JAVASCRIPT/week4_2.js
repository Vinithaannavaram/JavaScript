
    document.getElementById("fetchUserBtn").addEventListener("click", () => {
      fetch("https://randomuser.me/api/")
        .then(response => {
          if (!response.ok) {
            throw new Error("Network response was not ok " + response.status);
          }
          return response.json();
        })
        .then(data => {
          const user = data.results[0];
          const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;
          const email = user.email;
          const picture = user.picture.large;

          document.getElementById("userInfo").innerHTML = `
            <div class="user-card">
              <img src="${picture}" alt="Profile Picture"><br><br>
              <strong>Name:</strong> ${fullName} <br>
              <strong>Email:</strong> ${email}
            </div>
          `;
        })
        .catch(error => {
          document.getElementById("userInfo").innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
          console.error("Fetch error:", error);
        })
    });
 