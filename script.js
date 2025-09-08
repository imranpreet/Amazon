
import { todayDeal } from "./todayDeal.js"

let slideBtnLeft = document.getElementById("slide-btn-left")
let slideBtnRight = document.getElementById("slide-btn-right")
let imgItem = document.querySelectorAll(".image-item")


console.log(imgItem.length - 1)

let startSlider = 0
let endSlider = (imgItem.length - 1) * 100  // 700

slideBtnLeft.addEventListener("click", handleLeftBtn)

function handleLeftBtn() {
    if (startSlider < 0) {
        startSlider = startSlider + 100;
    }
    imgItem.forEach(element => {
        element.style.transform = `translateX(${startSlider}%)`;
    })
}

slideBtnRight.addEventListener("click", handleRightBtn)

function handleRightBtn() {
    if (startSlider >= -endSlider + 100) {
        startSlider = startSlider - 100;
    }
    imgItem.forEach(element => {
        element.style.transform = `translateX(${startSlider}%)`;
    })

}
//render automatic
function renderSlideAuto() {

    if (startSlider >= -endSlider + 100) {
        handleRightBtn()
    }
    else {
        startSlider = 0;
    }
}
setInterval(renderSlideAuto, 2000);




/***** sidebar navigation  */
const sidebarNavigationEl = document.getElementById("sidebar-container-navigation-id")
const sidebarOpenNavigationEl = document.getElementById("open-nav-sidebar")
const sidebarCloseNavigationEl = document.getElementById("sidebar-navigation-close")


//  console.log(sidebarNavigationEl)

sidebarOpenNavigationEl.addEventListener("click", () => {
    sidebarNavigationEl.classList.toggle("slidebar-show")
})
sidebarCloseNavigationEl.addEventListener("click", () => {
    sidebarNavigationEl.classList.toggle("slidebar-show")
})




//today deals 
console.log(todayDeal)
// --- TODAY'S DEALS (render from imported todayDeal) ---
let todayDealProductListEl = document.querySelector(".today_deals_product_list");
let todayDealProductHTML = "";

for (let i = 0; i < todayDeal.length; i++) {
    todayDealProductHTML += `
        <div class="today_deals_product_item">
            <div class="todayDeals_product_image">
                <img src="${todayDeal[i].img}" />
            </div>
            <div class="discount_Contaienr">
                <a href="#">Up to ${todayDeal[i].discount}% off</a>
                <a href="#">${todayDeal[i].DealOfDay}</a>
            </div>
            <p>${todayDeal[i].desc}</p>
        </div>
    `;
}
todayDealProductListEl.innerHTML = todayDealProductHTML;

// AFTER we set innerHTML — query the items (important!)
let today_deals_product_itemEl = document.querySelectorAll(".today_deals_product_item");

// simple translation-based scroll (small step)
let startProduct = 0;
const STEP = 100; // percentage shift per click (adjust if needed)
const VISIBLE_COUNT = 3; // how many items fit in view (approx)

const prevBtn = document.getElementById("today_deal_btn_prev");
const nextBtn = document.getElementById("today_deal_btn_next");

prevBtn.addEventListener("click", () => {
    // move right (increase)
    if (startProduct < 0) {
        startProduct += STEP;
        today_deals_product_itemEl.forEach(el => el.style.transform = `translateX(${startProduct}%)`);
    }
});

nextBtn.addEventListener("click", () => {
    // move left (decrease) but not beyond total items
    const maxShift = -Math.max(0, (today_deals_product_itemEl.length - VISIBLE_COUNT) * STEP);
    if (startProduct > maxShift) {
        startProduct -= STEP;
        today_deals_product_itemEl.forEach(el => el.style.transform = `translateX(${startProduct}%)`);
    }
});


// --- BEST SELLERS FUNCTIONALITY (DOM-based, clickable cards) ---
const bestSellersBtn = document.getElementById("best-sellers-btn");

function collectBestSellerImages() {
    const urls = [];
    document.querySelectorAll(".image-item img").forEach(img => { if (img && img.src) urls.push(img.src); });
    document.querySelectorAll(".today_deals_product_item img").forEach(img => { if (img && img.src) urls.push(img.src); });

    if (urls.length === 0) {
        urls.push(
            "https://m.media-amazon.com/images/I/71cp9PVuTfL._SX3000_.jpg",
            "https://m.media-amazon.com/images/I/61GnAucagBL._SX3000_.png",
            "https://m.media-amazon.com/images/I/71qlKqpJnlL._SX3000_.jpg"
        );
    }
    return urls;
}

function renderBestSellersSection() {
    // remove existing if present
    const existing = document.querySelector(".best-sellers-section");
    if (existing) existing.remove();

    const images = collectBestSellerImages();

    const section = document.createElement("section");
    section.className = "best-sellers-section container";
    section.style.padding = "20px";

    const heading = document.createElement("h2");
    heading.textContent = "Amazon Bestsellers";
    heading.style.marginTop = "0";
    section.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "best-sellers-grid";
    grid.style.display = "grid";
    grid.style.gridTemplateColumns = "repeat(auto-fill, minmax(180px, 1fr))";
    grid.style.gap = "16px";

    images.forEach((src, idx) => {
        const card = document.createElement("div");
        card.className = "best-seller-card";
        card.style.background = "#fff";
        card.style.padding = "10px";
        card.style.borderRadius = "6px";
        card.style.boxShadow = "0 1px 4px rgba(0,0,0,0.08)";
        card.style.cursor = "pointer";

        const img = document.createElement("img");
        img.src = src;
        img.alt = `best-${idx}`;
        img.style.width = "100%";
        img.style.height = "140px";
        img.style.objectFit = "cover";
        img.style.borderRadius = "4px";

        const p = document.createElement("p");
        p.textContent = `Product ${idx + 1}`;
        p.style.margin = "8px 0 0";
        p.style.fontSize = "14px";

        const small = document.createElement("small");
        small.textContent = "₹999";
        small.style.color = "#777";

        // Open image in new tab when clicked
        card.addEventListener("click", () => {
            window.open(src, "_blank");
        });

        card.appendChild(img);
        card.appendChild(p);
        card.appendChild(small);
        grid.appendChild(card);
    });

    section.appendChild(grid);

    const mainEl = document.querySelector("main") || document.body;
    mainEl.insertAdjacentElement("afterbegin", section);
    section.scrollIntoView({ behavior: "smooth" });
}

// attach click safely (check existence)
if (bestSellersBtn) {
    bestSellersBtn.addEventListener("click", (e) => {
        e.preventDefault();
        renderBestSellersSection();
    });
} else {
    console.warn("best-sellers-btn not found in DOM. Make sure you added id=\"best-sellers-btn\" to the nav item.");
}

  document.getElementById('current-year').textContent = new Date().getFullYear();

