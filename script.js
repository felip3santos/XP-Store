document.addEventListener("DOMContentLoaded", () => {

    const hamburger = document.querySelector(".hamburger");
    const navMobile = document.querySelector(".nav-mobile");
    const closeBtn = document.querySelector(".close-menu");

    if (hamburger) {
        hamburger.addEventListener("click", () => {
            navMobile.classList.add("active");
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            navMobile.classList.remove("active");
        });
    }

});
