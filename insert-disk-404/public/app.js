(() => {
  const rows = [...document.querySelectorAll("#file-list li")];
  const detail = document.getElementById("detail");
  const status = document.getElementById("status");
  if (!rows.length) return;
  const messages = {
    readme: "README.TXT — Welcome, operator. One file wandered outside this directory. Your archive is safe. Choose WAY_BACK.MAP to find a working route.",
    map: "WAY_BACK.MAP — Route found: / (ROOT DIRECTORY). Select RETURN TO HOME to open the surviving home directory.",
    memory: "LAST_MEMORY.DAT — A note from the previous user: “If you get lost, don't panic. The important things are still here.”",
    missing: "YOUR_FILE.EXE — 404: This file is not present on Disk A:. It may have been moved, renamed, or never existed."
  };
  let index = 0;
  function select(next, inspect = false) {
    index = (next + rows.length) % rows.length;
    rows.forEach((row, i) => {
      row.classList.toggle("selected", i === index);
      row.tabIndex = i === index ? 0 : -1;
    });
    rows[index].focus({ preventScroll: true });
    if (inspect) {
      detail.textContent = messages[rows[index].dataset.file];
      status.textContent = "READ OPERATION COMPLETE — DISK IS SAFE.";
    }
  }
  rows.forEach((row, i) => {
    row.addEventListener("click", () => select(i, true));
    row.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i, true); }
    });
  });
  document.addEventListener("keydown", e => {
    if (["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault(); select(index + (e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key === "Enter") {
      if (document.activeElement?.dataset?.file) select(index, true);
    } else if (e.key.toLowerCase() === "h") {
      window.location.href = "/";
    } else if (e.key === "Escape") {
      detail.textContent = "Inspection closed. Select another surviving file, or return home.";
      status.textContent = "READY — AWAITING INPUT.";
    }
  });
  document.getElementById("back-btn").addEventListener("click", () => {
    if (history.length > 1) history.back();
    else { detail.textContent = "No previous page is available in this tab. Use RETURN TO HOME instead."; status.textContent = "BROWSER HISTORY EMPTY."; }
  });
  document.getElementById("secret-btn").addEventListener("click", () => {
    detail.textContent = "HIDDEN SECTOR 0x0197 FOUND — “The way home was never deleted.” Press H or choose RETURN TO HOME.";
    status.textContent = "SECRET RECOVERED — SECTOR 0x0197.";
  });
  select(0);
})();