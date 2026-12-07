export default function page() {
  return `
    <div class="account">
        <a class="logo" href="#">
            <img src="./public/logo.svg" alt="" />
        </a>
        <div class="account__content">
            <form id="signin-form" class="account__form">
            <h2>Sign In</h2>
            <input type="email" id="signin-email" placeholder="Enter email address*" />
            <input
                type="password"
                name="password"
                id="signin-password"
                placeholder="Enter password*"
            />
            <button type="submit">SIGN IN</button>
            <p>
                Don't have an account? <a href="#signup">Create an account</a>
            </p>
            </form>
            <img src="./public/pricelock.avif" alt="" />
        </div>
        <div class="bottom__links">
            <p>© 2026 Keurig Green Mountain, Inc. - All Rights Reserved</p>
            <a href="#">Terms of Use</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Modern Slavery Act</a>
        </div>
    </div>;
    `;
}

import { auth } from "../src/firebase/firebase.js";
import { signInWithEmailAndPassword } from "firebase/auth";

export function init() {
  document.querySelector("#signin-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.querySelector("#signin-email").value;
    const password = document.querySelector("#signin-password").value;
    console.log(
      "Sign in form submitted with email:",
      email,
      "and password:",
      password,
    );
    login(email, password);
  });

  async function login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      console.log("User signed in:", userCredential.user);
      alert("signed in!");
      window.location.hash = "coffeemakers";
    } catch (error) {
      console.error("Error signing in:", error);
    }
  }
}
