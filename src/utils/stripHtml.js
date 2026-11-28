export const stripHtml = (html = "") => {
  const el = document.createElement("div")
  el.innerHTML = html
  return (el.textContent || el.innerText || "").replace(/\s+/g, " ").trim()
}