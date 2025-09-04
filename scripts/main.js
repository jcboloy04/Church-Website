// scripts/main.js
// 1) Mobile drawer menu
const toggle = document.querySelector(".nav-toggle");
const drawer = document.querySelector(".drawer");
if (toggle && drawer) {
  toggle.addEventListener("click", () => drawer.classList.toggle("open"));
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) drawer.classList.remove("open");
  });
}

// 2) Set active nav link by URL path
const here = location.pathname.split("/").pop() || "index.html";
for (const a of document.querySelectorAll("nav a[data-nav]")) {
  const href = a.getAttribute("href");
  if ((here === "" && href.endsWith("index.html")) || href.endsWith(here))
    a.classList.add("active");
}

// 3) About page tabs (pills)
const tablist = document.querySelector('[role="tablist"]');
if (tablist) {
  const tabs = tablist.querySelectorAll('[role="tab"]');
  const panels = document.querySelectorAll('[role="tabpanel"]');
  tabs.forEach((t, i) =>
    t.addEventListener("click", () => {
      tabs.forEach((x) => {
        x.setAttribute("aria-selected", "false");
      });
      t.setAttribute("aria-selected", "true");
      panels.forEach((p, j) => (p.hidden = i !== j));
    })
  );
}

// 4) Sermons "View More"
const more = document.querySelector("[data-more]");
if (more) {
  more.addEventListener("click", () => {
    document.querySelectorAll("[data-hidden]").forEach((el) => {
      el.removeAttribute("data-hidden");
      el.style.display = "";
    });
    more.remove();
  });
}

// 5) Basic contact form validation (client-side)
const form = document.querySelector("form[novalidate]");
if (form) {
  form.addEventListener("submit", (e) => {
    const required = form.querySelectorAll("[required]");
    let ok = true;
    required.forEach((f) => {
      if (!f.value.trim()) {
        f.classList.add("error");
        ok = false;
      } else f.classList.remove("error");
    });
    if (!ok) {
      e.preventDefault();
      alert("Please fill in the required fields.");
    }
  });
}

// Navbar transparent-to-solid scroll effect
(function(){
  const header = document.querySelector('.site-header');
  if(!header) return;

  // Initially mark as "top"
  header.classList.add('top');

  const onScroll = () => {
    if(window.scrollY > 40) {
      header.classList.remove('top');
      header.classList.add('scrolled');
    } else {
      header.classList.add('top');
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll);
  onScroll(); // run on load
})();
