export function displayTaskMessages(
  type: "error" | "success",
  id: string,
  ...messages: string[]
) {
  const container = document.getElementById(id);
  if (container) {
    container.innerHTML = "";

    let style = "";
    if (type == "error") {
      style = "p-2 bg-red-400 text-white rounded shadow";
    } else {
      style = "p-2 bg-green-400 text-white rounded shadow";
    }

    messages.forEach((m) => {
      const messageHtml = `<p class="${style}">${m}</p>`;
      container.insertAdjacentHTML("beforeend", messageHtml);
    });
  }
}
