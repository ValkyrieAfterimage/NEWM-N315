export default function page() {
  return `
    <div class="account">
        <a class="logo" href="#">
            <img src="./public/logo.svg" alt="" />
        </a>
        <div class="account__content">
            <form id="signup-form" class="account__form">
            <h2>Sign Up</h2>
            <input type="email" id="signup-email" placeholder="Enter email address*" />
            <input
                type="password"
                name="password"
                id="signup-password"
                placeholder="Enter password*"
            />
            <button type="submit">SIGN UP</button>
            <p>
                Already have an account? <a href="#signin">Sign In</a>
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
import { createUserWithEmailAndPassword } from "firebase/auth";

export function init() {
  document.querySelector("#signup-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.querySelector("#signup-email").value;
    const password = document.querySelector("#signup-password").value;
    console.log(
      "Sign up form submitted with email:",
      email,
      "and password:",
      password,
    );
    signUp(email, password);
  });

  async function signUp(email, password) {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      console.log("User signed up:", userCredential.user);
      alert("signed up!");
      window.location.hash = "coffeemakers";
    } catch (error) {
      console.error("Error signing up:", error);
    }
  }
}
