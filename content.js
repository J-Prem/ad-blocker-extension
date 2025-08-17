const adSelectors = [
  "[id^=ad]",
  "[class*='ads']",
  "[class*='Ad']",
  "[class*='advert']",
  "iframe[src*='ads']",
  "[class*='sponsored']",
  "[class*='banner']",
  "[class*='promo']",
  "aside",
  ".popup-ad",
  "#ad-banner",
  ".ad-container"
];
function hideAds() {
  adSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.remove();
    });
  });
}
hideAds();
setTimeout(hideAds, 2000);
setInterval(hideAds, 5000);
