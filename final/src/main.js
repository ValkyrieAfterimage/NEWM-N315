// NOTE TO SELF: TO LINK IMAGES IN A VITE PROJECT, TREAT THE PUBLIC FOLDER AS THE BASE DIRECTORY. CREATE AN IMAGES FOLDER INSIDE THE PUBLIC FOLDER, AND REFERENCE IMAGES WITH THE URL `src="images/imageurl.ext"`

// firebase, vite, etc
import "./scss/styles.scss";
import { auth } from "./firebase/firebase.js";

console.log("Firebase initialized:", auth);

// mobile header

const hamburger = document.querySelector("#hamburger-icon");
hamburger.addEventListener("click", () => {
  document.body.classList.toggle("open");
});

// page changer

import { loadPage } from "./model.js";

function changeRoute() {
  let hashTag = window.location.hash;
  let pageID = hashTag.replace("#", "");
  loadPage(pageID);
}

function initURLListener() {
  loadPage("coffeemakers"); //default page
  window.addEventListener("hashchange", changeRoute);
}

// cart

function initCart() {
  if (!localStorage.getItem("cart")) {
    localStorage.setItem("cart", "[]");
  }
}

// init

function initApp() {
  initURLListener();
  initCart();
}

initApp();
