/*
  ShotCard
  Version 0.1

  Application navigation
*/

"use strict";

const pages = {
  home: {
    title: "Home",
    icon: "⌂"
  },

  "new-round": {
    title: "New Round",
    icon: "+"
  },

  courses: {
    title: "Courses",
    icon: "⚑"
  },

  statistics: {
    title: "Statistics",
    icon: "▥"
  },

  history: {
    title: "Round History",
    icon: "◷"
  },

  players: {
    title: "Players",
    icon: "♙"
  }
};

/*
  Display selected page
*/

function showPage(pageName) {

  if (!Object.hasOwn(pages, pageName)) {
    pageName = "home";
  }

  const homePage =
    document.getElementById("home-page");

  const contentPage =
    document.getElementById("content-page");

  const pageTitle =
    document.getElementById("page-title");

  const pageIcon =
    document.getElementById("page-icon");

  if (pageName === "home") {

    homePage.hidden = false;
    contentPage.hidden = true;

  } else {

    homePage.hidden = true;
    contentPage.hidden = false;

    pageTitle.textContent =
      pages[pageName].title;

    pageIcon.textContent =
      pages[pageName].icon;
  }

  /*
    Update navigation
  */

  document
    .querySelectorAll(".bottom-nav button")
    .forEach(button => {

      const isActive =
        button.dataset.page === pageName;

      button.classList.toggle(
        "active",
        isActive
      );

      if (isActive) {
        button.setAttribute(
          "aria-current",
          "page"
        );
      } else {
        button.removeAttribute(
          "aria-current"
        );
      }

    });

  window.scrollTo(0, 0);
}

/*
  Handle navigation clicks
*/

document.addEventListener("click", event => {

  const button =
    event.target.closest("[data-page]");

  if (!button) {
    return;
  }

  const pageName =
    button.dataset.page;

  showPage(pageName);

});

/*
  Initialise application
*/

showPage("home");
