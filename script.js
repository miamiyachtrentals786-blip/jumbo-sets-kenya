const searchForm = document.querySelector(".search");
const searchInput = document.querySelector("#productSearch");
const productCards = [...document.querySelectorAll(".product-card")];
const filterButtons = [...document.querySelectorAll(".filter-button")];
const resultsMessage = document.querySelector("#resultsMessage");
const noResults = document.querySelector("#noResults");
const cartButton = document.querySelector("#cartButton");
const cartPanel = document.querySelector("#cartPanel");
const cartBackdrop = document.querySelector("#cartBackdrop");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartItemLabel = document.querySelector("#cartItemLabel");
const cartTotal = document.querySelector("#cartTotal");
const whatsappOrder = document.querySelector("#whatsappOrder");
const toast = document.querySelector("#toast");
const cart = new Map();
const whatsappNumber = "254737742282";
const formatPrice = new Intl.NumberFormat("en-KE");
let activeCategory = "all";

const productPhotos = {
  cement: {
    src: "assets/product-photos/cement-bag.jpg",
    alt: "Bagged cement stacked at a building supply yard",
    creator: "Mike Cogh",
    source: "https://www.flickr.com/photos/89165847@N00/28123635574",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  roofing: {
    src: "assets/product-photos/roof-sheets.jpg",
    alt: "Workers carrying corrugated roofing sheets",
    creator: "JoeGoaUk73",
    source: "https://www.flickr.com/photos/95914901@N08/27453279660",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  steel: {
    src: "assets/product-photos/rebar-kctoh.jpg",
    alt: "Rows of steel reinforcement bars",
    creator: "KC Toh",
    source: "https://www.flickr.com/photos/36000391@N07/4433483933",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  aggregates: {
    src: "assets/product-photos/gravel.jpg",
    alt: "Gravel and exposed stone at an open quarry",
    creator: "Kamil Porembiński",
    source: "https://www.flickr.com/photos/22178197@N00/14085369380",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  plumbing: {
    src: "assets/product-photos/pvc-pipe.jpg",
    alt: "Blue PVC pipes stacked at a supplier",
    creator: "Pam_Broviak",
    source: "https://www.flickr.com/photos/23870457@N06/2269567444",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  electrical: {
    src: "assets/product-photos/electrical.jpg",
    alt: "Electrical cables displayed at a market shop",
    creator: "Martin Lopatka",
    source: "https://www.flickr.com/photos/88654826@N00/25620533495",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  paint: {
    src: "assets/product-photos/paintbrush.jpg",
    alt: "A paintbrush resting on an open paint tin",
    creator: "Alan Cleaver",
    source: "https://www.flickr.com/photos/11121568@N06/4121413003",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  tools: {
    src: "assets/product-photos/tools.jpg",
    alt: "A cordless construction drill on a work surface",
    creator: "Unsplash",
    source: "https://unsplash.com/license",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
};

const productPhotoOverrides = {
  "13 amp twin switched socket outlet": {
    src: "assets/product-photos/socket.jpg",
    alt: "A wall-mounted electrical switch",
    creator: "lamdogjunkie",
    source: "https://www.flickr.com/photos/14226960@N00/9296951538",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  "5 metre tape measure": {
    src: "assets/product-photos/tape-measure-photo.jpg",
    alt: "Measuring tapes arranged on a light background",
    creator: "chimpwithcan",
    source: "https://www.mechanicalcaveman.com/",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    fit: "contain",
  },
  "jembe hand hoe farm garden": null,
  "builder shovel spade steel": null,
  "panga machete farm garden": {
    src: "assets/product-photos/machete-product.jpg",
    alt: "Machete blade on a neutral background",
    creator: "Ivan Yulaev",
    source: "https://commons.wikimedia.org/wiki/File:Machete_knife_blade.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    fit: "contain",
  },
  "safety gumboots wellington boots": {
    src: "assets/product-photos/red-rubber-boots.jpg",
    alt: "Red rubber boots displayed on a wooden floor",
    creator: "J. Ronald Lee",
    source: "https://jronaldlee.com/",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    fit: "contain",
  },
  "flush interior bedroom door": {
    src: "assets/product-photos/door-flush-unsplash.jpg",
    alt: "Plain wooden door with its surrounding frame",
    creator: "Jon Tyson",
    source: "https://unsplash.com/photos/closed-door-7uPzmidQ4jI",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  "interior bedroom door": {
    src: "assets/product-photos/door-bedroom-unsplash.jpg",
    alt: "White paneled door and frame in a room",
    creator: "Ryunosuke Kikuno",
    source: "https://unsplash.com/photos/an-empty-room-with-a-white-door-and-a-blue-wall-rIcDuE91HWk",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  "panel wooden interior door": {
    src: "assets/product-photos/door-panel-unsplash.jpg",
    alt: "Dark wooden paneled door with a brass handle",
    creator: "Sophie Dale",
    source: "https://unsplash.com/photos/black-wooden-4-panel-door-closed-dJycgkec2p0",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  "door frame accessories": {
    src: "assets/product-photos/door-bedroom-unsplash.jpg",
    alt: "White door installed in a finished door frame",
    creator: "Ryunosuke Kikuno",
    source: "https://unsplash.com/photos/an-empty-room-with-a-white-door-and-a-blue-wall-rIcDuE91HWk",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  "steel security entrance door": {
    src: "assets/product-photos/door-security-unsplash.jpg",
    alt: "White paneled entrance door with a digital lock",
    creator: "Yucel M",
    source: "https://unsplash.com/photos/white-wooden-door-with-black-door-lever-_-lOcgQ4NiE",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  "plain bathroom mirror shelf 600x800": {
    src: "assets/product-photos/mirror-bathroom-unsplash.jpg",
    alt: "Wall mirror above a bathroom basin and tiled counter",
    creator: "Sanju Pandita",
    source: "https://unsplash.com/photos/a-bathroom-with-a-sink-mirror-and-shower-gPSTr6qsBWg",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  "silver aluminum framed wall mirror 500x700": {
    src: "assets/product-photos/mirror-cabinet-unsplash.jpg",
    alt: "Rectangular mirror and storage shelves above a bathroom vanity",
    creator: "Sanibell BV",
    source: "https://unsplash.com/photos/brown-wooden-wall-mounted-cabinet-xvOML5tdKMk",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  "Mikado LED rectangle mirror 600x800": {
    src: "assets/product-photos/mirror-vanity-unsplash.jpg",
    alt: "Large illuminated mirror above a double bathroom vanity",
    creator: "Johnny Woods",
    source: "https://unsplash.com/photos/a-bathroom-with-two-sinks-and-a-large-mirror-dFM9RHfnNLE",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  "Casa white mirror cabinet 600x470": {
    src: "assets/product-photos/mirror-cabinet-unsplash.jpg",
    alt: "Bathroom wall mirror with nearby storage shelves and vanity",
    creator: "Sanibell BV",
    source: "https://unsplash.com/photos/brown-wooden-wall-mounted-cabinet-xvOML5tdKMk",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  "Twyford 60x60 polished floor tiles": null,
  "heavy duty parking floor tiles 40x40": null,
  "bathroom non-slip tiles 30x30": null,
};

function addPhotoCredit(visual, photo) {
  const credit = document.createElement("span");
  credit.className = "image-credit";
  credit.append("Photo: ");

  const sourceLink = document.createElement("a");
  sourceLink.href = photo.source;
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.textContent = photo.creator;

  const licenseLink = document.createElement("a");
  licenseLink.href = photo.licenseUrl;
  licenseLink.target = "_blank";
  licenseLink.rel = "noopener noreferrer";
  licenseLink.textContent = photo.license;

  credit.append(sourceLink, " · ", licenseLink);
  visual.append(credit);
}

function applyProductPhotos() {
  productCards.forEach((card) => {
    const visual = card.querySelector(".product-visual");
    if (!visual) throw new Error(`Product card is missing its image area: ${card.dataset.name}`);

    const existingPhoto = visual.querySelector(".product-photo");
    if (existingPhoto) {
      visual.classList.add("photo-real");
      return;
    }

    const photoOverride = productPhotoOverrides[card.dataset.name];
    if (photoOverride === null) return;

    const photo = photoOverride || productPhotos[card.dataset.category];
    if (!photo) throw new Error(`No product photo is configured for: ${card.dataset.name}`);

    const image = document.createElement("img");
    image.className = photo.fit === "contain" ? "product-photo product-photo-contained" : "product-photo";
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    image.decoding = "async";

    visual.classList.add("photo-real");
    visual.prepend(image);
    addPhotoCredit(visual, photo);
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function updateProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesSearch = !query || card.dataset.name.toLocaleLowerCase().includes(query);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  noResults.hidden = visibleCount > 0;
  resultsMessage.textContent = query || activeCategory !== "all"
    ? `${visibleCount} ${visibleCount === 1 ? "product" : "products"} found`
    : `Showing all ${visibleCount} products`;
}

function setCategory(category) {
  activeCategory = category;
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === category;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  updateProducts();
}

function renderCart() {
  cartItems.replaceChildren();
  let itemCount = 0;
  let subtotal = 0;

  if (cart.size === 0) {
    const empty = document.createElement("div");
    empty.className = "cart-empty";
    empty.innerHTML = '<span aria-hidden="true">▱</span><p>Your list is empty.</p><small>Add products to start planning your materials.</small>';
    cartItems.append(empty);
  } else {
    cart.forEach((item, id) => {
      itemCount += item.quantity;
      subtotal += item.price * item.quantity;

      const line = document.createElement("div");
      line.className = "cart-line";

      const name = document.createElement("strong");
      name.textContent = item.name;
      const price = document.createElement("span");
      price.textContent = `KSh ${formatPrice.format(item.price * item.quantity)}`;

      const quantity = document.createElement("div");
      quantity.className = "cart-quantity";
      const decrease = document.createElement("button");
      decrease.type = "button";
      decrease.dataset.action = "decrease";
      decrease.dataset.id = id;
      decrease.setAttribute("aria-label", `Remove one ${item.name}`);
      decrease.textContent = "−";
      const quantityLabel = document.createElement("span");
      quantityLabel.textContent = `Qty ${item.quantity}`;
      const increase = document.createElement("button");
      increase.type = "button";
      increase.dataset.action = "increase";
      increase.dataset.id = id;
      increase.setAttribute("aria-label", `Add one ${item.name}`);
      increase.textContent = "+";
      quantity.append(decrease, quantityLabel, increase);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "cart-line-remove";
      remove.dataset.action = "remove";
      remove.dataset.id = id;
      remove.textContent = "Remove";
      line.append(name, price, quantity, remove);
      cartItems.append(line);
    });
  }

  cartCount.textContent = String(itemCount);
  cartCount.setAttribute("aria-label", `${itemCount} ${itemCount === 1 ? "item" : "items"}`);
  cartItemLabel.textContent = `(${itemCount})`;
  cartTotal.textContent = `KSh ${formatPrice.format(subtotal)}`;

  const orderMessage = cart.size
    ? `Hello JUMBO SETS!, I'd like to order:\n${[...cart.values()].map((item) => `- ${item.name} x ${item.quantity}: KSh ${formatPrice.format(item.price * item.quantity)}`).join("\n")}\nIndicative subtotal: KSh ${formatPrice.format(subtotal)}\nDelivery town/estate: (please add)\nPlease confirm current prices, availability and delivery.`
    : "Hello JUMBO SETS!, I'd like to place an order. Please share current prices, availability and delivery details. My town/estate is:";
  whatsappOrder.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;
}

function setCartOpen(open) {
  cartPanel.classList.toggle("open", open);
  cartPanel.setAttribute("aria-hidden", String(!open));
  cartPanel.inert = !open;
  cartBackdrop.hidden = !open;
  cartButton.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("cart-open", open);
  if (open) {
    document.querySelector("#closeCart").focus();
  } else {
    cartButton.focus();
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateProducts();
  document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", updateProducts);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setCategory(button.dataset.filter));
});
document.querySelectorAll(".department-card").forEach((button) => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.filter);
    document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelector("#clearSearch").addEventListener("click", () => {
  searchInput.value = "";
  setCategory("all");
  searchInput.focus();
});

document.querySelector("#productGrid").addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;

  const { id, name, price } = button.dataset;
  const existing = cart.get(id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.set(id, { name, price: Number(price), quantity: 1 });
  }
  renderCart();
  showToast(`${name} added to your materials list`);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const item = cart.get(button.dataset.id);
  if (!item) return;

  if (button.dataset.action === "increase") item.quantity += 1;
  if (button.dataset.action === "decrease") item.quantity -= 1;
  if (button.dataset.action === "remove" || item.quantity <= 0) cart.delete(button.dataset.id);
  renderCart();
});

cartButton.addEventListener("click", () => setCartOpen(true));
document.querySelector("#closeCart").addEventListener("click", () => setCartOpen(false));
cartBackdrop.addEventListener("click", () => setCartOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartPanel.classList.contains("open")) setCartOpen(false);
});
whatsappOrder.addEventListener("click", () => setCartOpen(false));

cartPanel.inert = true;
applyProductPhotos();
renderCart();
updateProducts();
