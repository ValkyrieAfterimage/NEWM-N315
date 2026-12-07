import { auth } from "./firebase/firebase.js";
import { signOut, onAuthStateChanged } from "firebase/auth";

const pages = import.meta.glob("../pages/*.js");

export async function loadPage(pageID) {
  document.body.classList.remove("open");

  const app = document.querySelector("#app");
  const path = `../pages/${pageID}.js`;

  try {
    if (!pages[path]) {
      app.innerHTML = `<h1>404 - Page Not Found</h1>`;
      return;
    }

    const module = await pages[path]();
    app.innerHTML = module.default();
    console.log(`${pageID} page loaded!`);

    if (typeof module.init === "function") {
      module.init();
    }
  } catch (error) {
    console.error("error loading page:", error);
    app.innerHTML = `<h1>Error Loading Page!</h1>`;
  }

  // header login

  let loginButtons = document.querySelectorAll("#nav-account");
  let loginImgs = document.querySelectorAll("#nav-account-img");

  onAuthStateChanged(auth, (user) => {
    if (user) {
      console.log("User is signed in:", user);
      document.body.classList.add("signedin");
      loginImgs.forEach((b) => (b.src = "./public/account-filled.svg"));
      loginButtons.forEach((button) =>
        button.addEventListener("click", () => {
          signout();
          window.location.hash = "coffeemakers";
        }),
      );
    } else {
      console.log("No user is signed in.");
      document.body.classList.remove("signedin");
      loginImgs.forEach((b) => (b.src = "./public/account.svg"));
      loginButtons.forEach((button) =>
        button.addEventListener("click", () => {
          window.location.hash = "signin";
        }),
      );
    }
  });

  async function signout() {
    try {
      await signOut(auth);
      console.log("User signed out.");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  }

  //   cart amount
  const amountsArray = document.querySelectorAll("#amount");
  let amount = JSON.parse(localStorage.getItem("cart")).length;
  amountsArray.forEach((div) => {
    div.innerHTML = amount;
  });
}
