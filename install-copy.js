if (navigator.clipboard?.writeText) {
  document.querySelectorAll(".copy").forEach(button => {
    const command = button.closest(".command").querySelector("code");
    let reset;

    button.hidden = false;
    button.addEventListener("click", async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(command.textContent);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Copy failed";
      }
      reset = setTimeout(() => {
        button.textContent = "Copy";
      }, 2000);
    });
  });
}
