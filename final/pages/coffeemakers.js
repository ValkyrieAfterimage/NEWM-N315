export default function page() {
  return `
    <div class="coffeemakers">
        <div class="offers">
          <div class="offer">
            <a href="#">
              LIMITED TIME<br />K-Supreme® Gen 2 only $29.99 in a Keurig®
              Starter Kit<br />Ends 12/8.
              <span class="offer__details">See Details</span>
            </a>
          </div>
          <div class="offer" href="#">
            <a href="#">
              $10.49 per box on 1st Auto-Delivery Order<br />Use code:
              JOYBREW<br />Ends 12/2.
              <span class="offer__details">See Details</span>
            </a>
          </div>

          <div class="offer" href="#">
            <a href="#">
              Up to 50% off Coffee Makers + Accessories<br />Use code:
              CYBERBREWZ<br />Ends 12/8.
              <span class="offer__details">See Details</span>
            </a>
          </div>
          <div class="offer" href="#">
            <a href="#">
              3 boxes of 20-24ct K-Cup® pods for $33<br />Use code: MERRY33<br />Ends
              12/2.
              <span class="offer__details">See Details</span>
            </a>
          </div>
        </div>
        <div class="coffeemakers__body">
          <img class="sale-banner" src="./public/sale-banner.webp" alt="" />
          <div class="filters">
            <div class="dropdowns">
              <div class="dropdown">
                <p>Categories</p>
                <img src="./public/down.svg" alt="" />
              </div>
              <div class="dropdown">
                <p>Features</p>
                <img src="./public/down.svg" alt="" />
              </div>
              <div class="dropdown">
                <p>Brew Type</p>
                <img src="./public/down.svg" alt="" />
              </div>
              <div class="dropdown">
                <p>Reservoir</p>
                <img src="./public/down.svg" alt="" />
              </div>
              <div class="dropdown">
                <p>Commercial</p>
                <img src="./public/down.svg" alt="" />
              </div>
              <div class="dropdown">
                <p>Color</p>
                <img src="./public/down.svg" alt="" />
              </div>
            </div>
            <div class="sort">
              <p>Sort by</p>
              <div class="sortby">
                <p>Popularity (all time)</p>
                <img src="./public/down.svg" alt="" />
              </div>
            </div>
          </div>
          <div class="filters-simple">Sort & Filter</div>
          <div id="coffeemakers-container" class="coffeemakers__list">
          </div>
          <div class="coffeemakers__info">
            <h1>Shop Coffee Makers</h1>
            <div class="info__buttons">
              <button>Specialty Coffee Makers</button>
              <button>Drip Coffee Makers</button>
              <button>Budget-Friendly Coffee Makers</button>
              <button>Space-Saving Coffee Makers</button>
            </div>
            <div class="info__info">
              <p>
                Find the right coffee maker for your daily routine. Whether
                you’re upgrading your current machine or buying your first
                brewer, Keurig® coffee makers are designed to make enjoying
                great coffee simple. With thoughtful features, reliable
                performance, and modern designs, today’s coffee makers help you
                brew with confidence every day.
              </p>
              <h2>Coffee Makers 101: Understanding Your Options</h2>
              <p>
                A coffee maker is more than just a kitchen appliance - it’s part
                of how you start your day, recharge in the afternoon, or wind
                down in the evening. Modern coffee makers are built for
                convenience, consistency, and flavor, making it easier than ever
                to enjoy coffee at home or at work.
              </p>
              <p>When choosing a coffee maker, consider:</p>
              <ul>
                <li>How much coffee you typically brew</li>
                <li>How much space you have on your countertop</li>
                <li>
                  Features that make your routine easier, like quick brewing and
                  easy cleanup
                </li>
              </ul>
              <p>
                If you already know the style you’re looking for, explore more
                specific options such as
                <a href="#">single serve coffee makers</a>,
                <a href="#">iced coffee makers</a>, or
                <a href="#">Smart Wi-Fi enabled coffee makers</a>.
              </p>
              <h2>Coffee Makers Designed for Everyday Convenience</h2>
              <p>
                Today’s coffee makers are designed to fit seamlessly into busy
                lifestyles. From compact footprints to intuitive controls,
                modern machines help you brew quickly without sacrificing taste.
                Many models are built with easy maintenance in mind,
                <a href="#"
                  >so keeping your coffee maker clean and running smoothly is
                  simple.</a
                >
              </p>
              <h2>How to Choose the Best Coffee Maker for You</h2>
              <p>
                The best coffee maker is one that matches your habits and
                preferences. If you brew one cup at a time, prefer different cup
                sizes, or want added flexibility in how you enjoy your coffee,
                exploring different machine features can help you find the right
                fit.
              </p>
              <h2>Coffee Maker FAQs</h2>
              <h3>What is the difference between coffee makers?</h3>
              <p>
                Coffee makers vary in size, brewing style, and features. Some
                are designed for quick, individual cups, while others focus on
                flexibility and customization. Choosing the right one depends on
                how you like to brew and drink your coffee.
              </p>
              <h3>How do I maintain my coffee maker?</h3>
              <p>
                Regular cleaning and descaling help keep your coffee maker
                brewing at its best. Many machines have removable parts that are
                easy to wash, and routine maintenance supports long-term
                performance.
              </p>
              <h3>How long do coffee makers last?</h3>
              <p>
                With proper care and regular cleaning, a quality coffee maker
                can provide years of reliable brewing. Following recommended
                maintenance steps helps ensure consistent flavor and performance
                over time.
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
}

import data from "../src/data/coffeemakers.json";

export function init() {
  const coffeemakersContainer = document.querySelector(
    "#coffeemakers-container",
  );
  const list = data.coffeemakers;

  list.forEach((cm) => {
    // colors
    const colors = cm.colors.map(
      (color) => `<div class="color" style="background-color: ${color}"></div>`,
    );
    // deal
    let deal = "";
    let coupon = "";
    if (cm.dealBanner) {
      deal = `
        <div class="deal" style="background-color: ${cm.dealColor}">
            ${cm.dealBanner}
        </div>
        `;
      if (cm.coupon) {
        coupon = `
        <div class="coupon">
            <div class="coupon__box">Coupon</div>
            <p class="coupon__message">${cm.coupon}</p>
        </div>
        `;
      }
    }

    coffeemakersContainer.insertAdjacentHTML(
      "beforeend",
      `
        <div id="${cm.id}" class="coffeemaker">
            ${deal}
            <img
            id="image"
            class="coffeemaker__image"
            src="./dist/${cm.image}"
            alt=""
            />
            <div class="coffeemaker__info">
            <div id="colors" class="colors">
                ${colors.join("")}
            </div>
            <h2 id="name">
                ${cm.name}
            </h2>
            <div class="price">
                <div class="price__numbers">
                <div class="sale">
                    <p class="little">$</p>
                    <p id="sale-price-starter">${cm.salePriceStarter}</p>
                    <p class="little">99</p>
                </div>
                <p class="base" id="base-price">$${cm.basePrice}.99</p>
                </div>
                <p class="label">with Keurig® Starter Kit</p>
            </div>
            <div class="price">
                <div class="price__numbers">
                <div class="sale">
                    <p class="little">$</p>
                    <p id="sale-price-site">${cm.salePriceSite}</p>
                    <p class="little">99</p>
                </div>
                <p class="base" id="base-price">$${cm.basePrice}.99</p>
                </div>
                <p class="label">
                Site deal: <span id="sale-site">$${cm.basePrice - cm.salePriceSite}.00</span> Off
                </p>
            </div>
            ${coupon}
            <div class="ratings">
                <div class="stars">
                <img src="./public/star-rating.webp" alt="" />
                <img src="./public/star-rating.webp" alt="" />
                <img src="./public/star-rating.webp" alt="" />
                <img src="./public/star-rating.webp" alt="" />
                <img src="./public/star-rating.webp" alt="" />
                </div>
                <p>
                <span id="rating">${cm.rating}</span> | (<span id="rating-amount"
                    >${cm.reviews}</span
                >)
                </p>
            </div>
            <div class="shipping">
                <img src="./public/free-shipping.svg" alt="" />
                <p>Free Shipping</p>
            </div>
            </div>
            <div class="coffeemaker__buy">
            <div class="compare">
                <div class="compare__box"></div>
                <p>Compare</p>
            </div>
            <button id="buy">BUY NOW</button>
            </div>
        </div>
        `,
    );
  });

  const buttonsArray = document.querySelectorAll("#buy");
  buttonsArray.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      let btnID = e.currentTarget.parentNode.parentNode.id;
      console.log("added", btnID, "to cart!");
      alert("added to cart!");
      let cart = JSON.parse(localStorage.getItem("cart"));
      cart.push(btnID);
      localStorage.setItem("cart", JSON.stringify(cart));
      console.log(btnID, cart);
    });
  });
}
