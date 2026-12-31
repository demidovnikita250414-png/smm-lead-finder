const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor?.("#eee8df");
  tg.setBackgroundColor?.("#eee8df");
}

const pages = document.querySelectorAll(".page");
const navItems = document.querySelectorAll(".nav-item");
navItems.forEach(item => {
  item.addEventListener("click", () => {
    const target = item.dataset.page;
    pages.forEach(page => {
      const isTarget = page.id === `page-${target}`;
      page.classList.remove("active");
      if (isTarget) {
        // Re-trigger the entrance animation even when returning to a tab.
        void page.offsetWidth;
        page.classList.add("active");
      }
    });
    navItems.forEach(nav => nav.classList.toggle("active", nav === item));
    window.scrollTo({top: 0, behavior: "smooth"});
    if (tg?.HapticFeedback?.selectionChanged) tg.HapticFeedback.selectionChanged();
  });
});

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(other => other.classList.toggle("selected", other === chip));
    if (tg?.HapticFeedback?.selectionChanged) tg.HapticFeedback.selectionChanged();
  });
});

document.getElementById("filterButton").addEventListener("click", () => {
  const chips = document.querySelector(".filter-row");
  chips.scrollIntoView({behavior: "smooth", block: "center"});
});
