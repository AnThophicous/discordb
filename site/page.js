const wave = document.querySelector("[data-wave]");
if (wave) {
  const text = wave.querySelector("p");
  const button = wave.querySelector("button");
  button.addEventListener("click", () => {
    text.textContent = "You waved back.";
    button.remove();
  });
}

const yours = document.querySelector("[data-yours]");
if (yours) {
  const about = `${navigator.userAgentData?.platform ?? ""} ${navigator.userAgent}`;
  const kind = /Android/i.test(about) ? "android" : /Win/i.test(about) ? "windows" : /Mac/i.test(about) && navigator.maxTouchPoints < 2 ? "macos" : /Linux|X11/i.test(about) ? "linux" : "";
  const group = kind && document.querySelector(`[data-system="${kind}"]`);
  if (group) {
    group.classList.add("yours");
    yours.textContent = "The ones for this computer are marked.";
  }
}
