document.querySelectorAll(".prompt-text").forEach(prompt => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-prompt";
  button.textContent = "Copy";
  button.title = "Copy prompt";
  button.setAttribute("aria-live", "polite");
  prompt.parentElement.prepend(button);

  let reset;
  button.addEventListener("click", async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      button.textContent = "Copied";
    } catch (error) {
      console.warn("Could not copy the prompt to the clipboard.", error);
      window.getSelection().selectAllChildren(prompt);
      button.textContent = "Copy manually";
    }
    reset = setTimeout(() => { button.textContent = "Copy"; }, 2200);
  });
});
