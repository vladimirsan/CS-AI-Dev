const loginButton = document.querySelector("#login");
const profileButton = document.querySelector("#profile");
const output = document.querySelector("#output");

let token = "";

async function logIn() {
  try {
    // btoa() is a built-in function that encodes a string in base-64. 
    const credentials = btoa("pizza:classroom");
    // fetch is a built-in function that makes an HTTP request and returns a promise that resolves to the response.
    // we use await to wait for the promise to resolve and get the response object.
    const response = await fetch("/login", {
      method: "POST",
      headers: { Authorization: "Basic " + credentials },
    });

    if (!response.ok) {
      output.textContent = "Login failed (" + response.status + ").";
      return;
    }

    // we need to await again because response.json() returns a promise that resolves to the parsed JSON object.
    const login = await response.json();
    token = login.token;
    // eventually we'll store this in the browser
    output.textContent = "Logged in. Now click View profile.";
  } catch {
    output.textContent = "Could not log in. Check that the demo server is running.";
  }
}

async function viewProfile() {
  try {
    const headers = {};
    if (token !== "") {
      headers.Authorization = "Bearer " + token;
    }

    const response = await fetch("/profile", { headers });
    const body = await response.text();
    output.textContent = response.status + "\n" + body;
  } catch {
    output.textContent = "Could not load the profile. Check that the demo server is running.";
  }
}

loginButton.addEventListener("click", logIn);
profileButton.addEventListener("click", viewProfile);
