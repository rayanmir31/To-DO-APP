// ✅ Your web app's Firebase configuration
var firebaseConfig = {
  apiKey: "AIzaSyDpcmXKiVpfLPf9JOJM4iXk1UozYkokqk8",
  authDomain: "todoapp-cab84.firebaseapp.com",
  projectId: "todoapp-cab84",
  storageBucket: "todoapp-cab84.firebasestorage.app",
  messagingSenderId: "304840537105",
  appId: "1:304840537105:web:bd9923b6568ff63695adb0"
};

// ✅ Initialize Firebase
firebase.initializeApp(firebaseConfig);
var auth = firebase.auth();
var database = firebase.database();

// ----------------------
// 🔐 AUTH FUNCTIONS
// ----------------------

// Show login form
function showLogin() {
  document.getElementById("signupForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
}

// Show signup form
function showSignup() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("signupForm").style.display = "block";
}

// ✅ Signup
function signup() {
  var email = document.getElementById("signupEmail").value;
  var password = document.getElementById("signupPassword").value;

  if (!email || !password) {
    alert("Please fill all fields!");
    return;
  }

  auth.createUserWithEmailAndPassword(email, password)
    .then(function () {
      alert("Signup successful! You can now log in.");
      document.getElementById("signupForm").style.display = "none";
      document.getElementById("loginForm").style.display = "block";
    })
    .catch(function (error) {
      alert(error.message);
    });
}

// ✅ Login
function login() {
  var email = document.getElementById("loginEmail").value;
  var password = document.getElementById("loginPassword").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(function () {
      alert("Login successful!");
    })
    .catch(function (error) {
      alert(error.message);
    });
}

// ✅ Logout
function logout() {
  auth.signOut().then(function () {
    alert("Logged out!");
  });
}

// ✅ Auth State Change
auth.onAuthStateChanged(function (user) {
  if (user) {
    // Show todo section
    document.getElementById("todoSection").style.display = "block";
    document.getElementById("logoutBtn").style.display = "inline-block";
    document.getElementById("authSection").style.display = "none";
    document.getElementById("loginBtn").style.display = "none";
    document.getElementById("signupBtn").style.display = "none";
  } else {
    // Hide todo section
    document.getElementById("todoSection").style.display = "none";
    document.getElementById("logoutBtn").style.display = "none";
    document.getElementById("authSection").style.display = "block";
    document.getElementById("loginBtn").style.display = "inline-block";
    document.getElementById("signupBtn").style.display = "inline-block";
  }
});

// ----------------------
// 📝 TODO FUNCTIONS
// ----------------------

var userInput = document.getElementById("todoInput");

// ✅ Add new todo
function addTodo() {
  if (userInput.value === "") {
    alert("Please enter a task!");
    return;
  }

  var user = auth.currentUser;
  if (!user) {
    alert("Please log in first!");
    return;
  }

  var todoText = userInput.value;
  var key = database.ref("todos").push().key;
  var todoData = {
    id: key,
    text: todoText,
    uid: user.uid
  };

  database.ref("todos/" + key).set(todoData);
  userInput.value = "";
}

// ✅ Delete all todos
function deleteAll() {
  var user = auth.currentUser;
  if (!user) return;

  database.ref("todos").orderByChild("uid").equalTo(user.uid).once("value", function (snapshot) {
    snapshot.forEach(function (child) {
      database.ref("todos/" + child.key).remove();
    });
  });
  document.getElementById("list").innerHTML = "";
}

// ✅ Delete single todo
function deleteSingleItem(btn, key) {
  btn.parentNode.remove();
  database.ref("todos/" + key).remove();
}

// ✅ Edit single todo
function editSingleItem(btn, key) {
  var updatedValue = prompt("Enter updated value:");
  if (updatedValue) {
    btn.parentNode.childNodes[0].data = updatedValue;
    database.ref("todos/" + key).update({ text: updatedValue });
  }
}

// ✅ Listen for new todos (only user’s own)
auth.onAuthStateChanged(function (user) {
  if (user) {
    var list = document.getElementById("list");
    list.innerHTML = "";

    database.ref("todos").orderByChild("uid").equalTo(user.uid).on("child_added", function (data) {
      var li = document.createElement("li");
      var liText = document.createTextNode(data.val().text);
      li.appendChild(liText);

      var delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.style.backgroundColor = "red";
      delBtn.setAttribute("onclick", "deleteSingleItem(this,'" + data.val().id + "')");
      li.appendChild(delBtn);

      var editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.style.backgroundColor = "green";
      editBtn.setAttribute("onclick", "editSingleItem(this,'" + data.val().id + "')");
      li.appendChild(editBtn);

      list.appendChild(li);
    });
  }
});


























