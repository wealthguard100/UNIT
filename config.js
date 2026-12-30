/* =========================================
   UNIT SETTINGS - EDIT HERE ONLY
   Change anything, whole website updates
========================================= */

window.UNIT = {
  loverName: "My Love",        // <-- change name here anytime
  senderName: "My Love",       // name saved in database
  yourName: "Eduard",

  homeTitle: "Love. Celebrate. Remember.",
  homeText: "UNIT is a private home for special moments. Open Christmas, enter the New Year, read love letters, and send a message from your heart.",

  christmasTitle: "Merry Christmas",
  newYearTitle: "Happy New Year",
  messageTitle: "Andika, My Love.",

  footer: "UNIT • FOR MY LOVE ONLY • MADE WITH LOVE"
};

/* Replace Mamy / My Love automatically on every page */
document.addEventListener("DOMContentLoaded", () => {
  const name = window.UNIT.loverName;

  document.title = document.title.replace(/Mamy/g, name);

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while (node = walker.nextNode()) {
    node.nodeValue = node.nodeValue
      .replace(/MAMY/g, name.toUpperCase())
      .replace(/Mamy/g, name);
  }

  document.querySelectorAll("[placeholder]").forEach(el => {
    el.placeholder = el.placeholder.replace(/Mamy/g, name);
  });
});
