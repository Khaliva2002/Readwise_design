/**
 *
 * Header
 * Header
 * Header
 * Header
 * Header
 * Header
 *
 */

const headerToggleButton = document.querySelector("#toggle-btn");
const pagesTabletList = document.querySelector("header .pages-tablet");
let isOpen = false;

function btnFunc() {
  if (isOpen) {
    pagesTabletList.style.display = "none";
    isOpen = false;
  } else {
    pagesTabletList.style.display = "flex";
    isOpen = true;
  }
}

addEventListener("click", btnFunc);
