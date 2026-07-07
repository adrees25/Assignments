async function loadUsers() {

    const userList = document.getElementById("userList");
    const loading = document.getElementById("loading");

    userList.innerHTML = "";
    loading.innerHTML = "Loading...";

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        const users = await response.json();

        loading.innerHTML = "";

        users.forEach(function(user){

            let li = document.createElement("li");

            li.innerHTML = `
                <b>Name:</b> ${user.name}<br>
                <b>Email:</b> ${user.email}<br>
                <b>Phone:</b> ${user.phone}<br>
                <b>Website:</b> ${user.website}
                <hr>
            `;

            userList.appendChild(li);

        });

    }

    catch(error){

        loading.innerHTML = "Error loading users.";

    }

}