export default function page() {
  return `
    <div class="cart">
        <div class="cart__container">
          <img class="banner" src="./public/cart-banner.webp" alt="" />
          <div class="free-shipping">
            <img src="./public/check.svg" alt="" />
            <p>You get FREE shipping!</p>
          </div>
          <div class="cart__main">
            <div class="cart__cart">
              <div class="cart__labels">
                <div>
                  <h1>Cart</h1>
                  <div class="cart__amount">
                    <span id="amount">0</span>
                  </div>
                </div>
                <div>
                  <button id="remove-all">
                    <img src="./public/trash.svg" alt="" /> Remove All
                  </button>
                </div>
              </div>
              <div id="cart" class="cart__items">
                
              </div>
            </div>
            <div class="cart__summary">
              <h1>Summary</h1>
              <div class="summary__body">
                <div class="amounts">
                  <div class="amount">
                    <p>Subtotal (<span id="amount">0</span> Items)</p>
                    <p class="num brown">$439.98</p>
                  </div>
                  <div class="amount">
                    <p>Savings & Discounts</p>
                    <p class="num red">-$220.00</p>
                  </div>
                  <div class="amount">
                    <p>Savings & Discounts</p>
                    <p class="num green">Free</p>
                  </div>
                </div>
                <div class="total">
                  <p>Order Total</p>
                  <p>219.98</p>
                </div>
                <button class="checkout">
                  <img src="./public/secure.svg" alt="" />Secure Checkout
                </button>
                <div class="or">
                  <div class="or__line"></div>
                  <p>OR</p>
                  <div class="or__line"></div>
                </div>
                <p class="express">Express Checkout</p>
                <p class="express small">
                  Sign-in or create an account to enjoy member benefits
                </p>
                <button class="apple">
                  <img src="./public/apple-pay.svg" alt="" />
                </button>
                <button class="google">
                  <img src="./public/google-pay.svg" alt="" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
        `;
}

import data from "../src/data/coffeemakers.json";
import { loadPage } from "../src/model";

export function init() {
  let cart = JSON.parse(localStorage.getItem("cart"));

  const cartContainer = document.querySelector("#cart");
  const list = data.coffeemakers;
  let trackerArray = [];

  // remove all from cart
  document.getElementById("remove-all").addEventListener("click", () => {
    const emptyCart = [];
    localStorage.setItem("cart", JSON.stringify(emptyCart));
    loadPage("cart");
  });

  cart.forEach((id) => {
    if (trackerArray.includes(id)) {
      let amount = document.getElementById(`${id}-amount-input`);
      amount.value = parseInt(amount.value) + 1;
    } else {
      console.log("adding", id, "to the array");
      trackerArray.push(id);

      const cm = list.find((cm) => cm.id === parseInt(id));

      cartContainer.insertAdjacentHTML(
        "beforeend",
        `
      <div id="${cm.id}" class="cart__item">
        <div class="cart__item__left">
          <img
            src="./public/${cm.image}"
            alt=""
          />
          <div class="item__info">
            <p>Keurig®</p>
            <h1>
              ${cm.name}
            </h1>
            <div class="price">
              <p class="base">$${cm.basePrice}.99</p>
              <p class="sale">$${cm.salePriceSite}.99 each</p>
            </div>
            <div class="amount">
              <button id="${id}-subtract">-</button>
              <input id="${id}-amount-input" type="text" value="1" />
              <button id="${id}-add">+</button>
            </div>
          </div>
        </div>
        <div class="item__options">
          <div class="buttons">
            <button>
              <img src="./public/save.svg" alt="" />Save For Later
            </button>
            <button id="${id}-remove">
              <img src="./public/trash.svg" alt="" />Remove
            </button>
          </div>
          <div class="options__bottom">
            <div class="points">
              +${cm.salePriceSite}9 Points <img src="./public/i.svg" alt="" />
            </div>
            <div class="price">
              <p class="base">$${cm.basePrice}.98</p>
              <p class="sale">$${cm.salePriceSite}.98</p>
            </div>
          </div>
        </div>
      </div>
      `,
      );

      // remove from cart
      document.getElementById(`${id}-remove`).addEventListener("click", () => {
        const cart = JSON.parse(localStorage.getItem("cart"));
        const filteredCart = cart.filter((cm) => {
          return parseInt(cm) != parseInt(id);
        });
        localStorage.setItem("cart", JSON.stringify(filteredCart));
        loadPage("cart");
      });

      // plus and minus
      document.getElementById(`${id}-add`).addEventListener("click", () => {
        let cart = JSON.parse(localStorage.getItem("cart"));
        cart.push(id);
        localStorage.setItem("cart", JSON.stringify(cart));
        loadPage("cart");
      });

      document
        .getElementById(`${id}-subtract`)
        .addEventListener("click", () => {
          let cart = JSON.parse(localStorage.getItem("cart"));
          cart.splice(cart.indexOf(id), 1);
          localStorage.setItem("cart", JSON.stringify(cart));
          loadPage("cart");
        });
    }
  });
}
