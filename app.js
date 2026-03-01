function hash(p){ return btoa(p); }

// UI toggles
function showLogin(){
    loginBox.classList.remove("hidden");
    registerBox.classList.add("hidden");
}
function showRegister(){
    registerBox.classList.remove("hidden");
    loginBox.classList.add("hidden");
}

// Register
function register(){
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = {
        username: regName.value,
        email: regEmail.value,
        phone: regPhone.value,
        password: hash(regPassword.value)
    };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    regMsg.innerText="Account created ✔";
}

// Login
function login(){
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u =>
        u.email === loginEmail.value &&
        u.password === hash(loginPassword.value)
    );

    if(user){
        localStorage.setItem("session", JSON.stringify(user));
        window.location.href="dashboard.html";
    } else {
        loginMsg.innerText="Invalid login";
    }
}

// Check login
function checkAuth(){
    const user = JSON.parse(localStorage.getItem("session"));
    if(!user){
        window.location.href="index.html";
    } else {
        if(document.getElementById("welcomeText")){
            welcomeText.innerText = "Welcome " + user.username;
        }
    }
}

// Logout
function logout(){
    localStorage.removeItem("session");
    window.location.href="index.html";
}

function showLogin(){
    choiceBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
}

function showRegister(){
    choiceBox.classList.add("hidden");
    registerBox.classList.remove("hidden");
}

function goBack(){
    loginBox.classList.add("hidden");
    registerBox.classList.add("hidden");
    choiceBox.classList.remove("hidden");
}

// Edit profile
function editProfile(){
    const user = JSON.parse(localStorage.getItem("session"));
    const newName = prompt("Enter new username", user.username);
    if(newName){
        user.username = newName;
        localStorage.setItem("session", JSON.stringify(user));
        alert("Profile updated");
        location.reload();
    }
}