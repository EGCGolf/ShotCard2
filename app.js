/*
  ShotCard
  Version 0.2.*

  Navigation and PWA functionali*y
*/

"use strict";

const pages =*{

  home: {
    title: "Home",
  * icon: "⌂"
  },

  "new-round": {
*   title: "New Round",
    icon: "*"
  },

  courses: {
    title: "C*urses",
    icon: "⚑"
  },

  stat*stics: {
    title: "Statistics",
*   icon: "▥"
  },

  history: {
  * title: "Round History",
    icon:*"◷"
  },

  players: {
    title: *Players",
    icon: "♙"
  }

};

/*
  Page navigation
*/

function sh*wPage(pageName) {

  if (!Object.h*sOwn(pages, pageName)) {
    pageN*me = "home";
  }

  const homePage*=
    document.getElementById("hom*-page");

  const contentPage =
  * document.getElementById("content-*age");

  const pageTitle =
    do*ument.getElementById("page-title")*

  const pageIcon =
    document.*etElementById("page-icon");

  if *pageName === "home") {

    homePa*e.hidden = false;
    contentPage.*idden = true;

  } else {

    hom*Page.hidden = true;
    contentPag*.hidden = false;

    pageTitle.te*tContent =
      pages[pageName].t*tle;

    pageIcon.textContent =
 *    pages[pageName].icon;

  }

  *ocument
    .querySelectorAll(".bo*tom-nav button")
    .forEach(butt*n => {

      const isActive =
   *    button.dataset.page === pageNa*e;

      button.classList.toggle(*        "active",
        isActive*      );

      if (isActive) {

 *      button.setAttribute(
       *  "aria-current",
          "page"*        );

      } else {

      * button.removeAttribute(
         *"aria-current"
        );

      }*
    });

  window.scrollTo(0, 0);*
}

/*
  Handle navigation clicks
*/

document.addEventListener("clic*", event => {

  const button =
  * event.target.closest("[data-page]*);

  if (!button) {
    return;
 *}

  showPage(button.dataset.page)*

});

/*
  Online / offline indic*tor
*/

function updateConnectionS*atus() {

  const indicator =
    document.getElementById("connection-status");

  if (!indicator) {
    return;
  }

  if (navigator.onLine) {

    indicator.textContent = "● Online";
    indicator.style.color = "#b8e8c2";

  } else {

    indicator.textContent = "● Offline";
    indicator.style.color = "#ffd27a";

  }

}

window.addEventListener(
  "online",
  updateConnectionStatus
);

window.addEventListener(
  "offline",
  updateConnectionStatus
);

/*
  Register service worker
*/

async function registerServiceWorker() {

  if (!("serviceWorker" in navigator)) {

    console.warn(
      "Service workers are not supported."
    );

    return;
  }

  try {

    const registration =
      await navigator.serviceWorker.register(
        "./sw.js",
        {
          scope: "./",
          updateViaCache: "none"
        }
      );

    console.log(
      "ShotCard service worker registered."
    );

    /*
      Check for a newer application version
      when the application opens online.
    */

    if (navigator.onLine) {

      registration.update().catch(error => {
        console.warn(
          "Update check unavailable:",
          error
        );
      });

    }

  } catch (error) {

    console.error(
      "Service worker registration failed:",
      error
    );

  }

}

/*
  Initialise ShotCard
*/

showPage("home");

updateConnectionStatus();

registerServiceWorker();
