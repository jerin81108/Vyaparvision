import "./styles.css";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initScene } from "./scene.js";
import { initSections } from "./sections.js";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lenis = new Lenis({ lerp: 0.08, smoothWheel: !reducedMotion });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

initSections(gsap, ScrollTrigger, reducedMotion);
initScene(gsap, ScrollTrigger, reducedMotion);

const fileInput = document.querySelector("#file");
const extractButton = document.querySelector("#extract");
const preview = document.querySelector("#preview");
const products = document.querySelector("#products");
const orderLink = document.querySelector("#order");
const status = document.querySelector("#demo-status");
const sampleItems = [
  { item: "Ponni rice", qty: "2 kg", price: "₹140" },
  { item: "Fresh milk", qty: "1 L", price: "₹64" },
  { item: "Tea powder", qty: "250 g", price: "₹95" },
  { item: "Sugar", qty: "1 kg", price: "₹48" }
];
let selectedImage = null;
let previewUrl = null;

function setStatus(message, kind = "info") {
  status.textContent = message;
  status.dataset.kind = kind;
}

fileInput.addEventListener("change", () => {
  selectedImage = fileInput.files?.[0] || null;
  extractButton.disabled = !selectedImage;
  products.replaceChildren();
  orderLink.hidden = true;
  setStatus("");
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  preview.replaceChildren();

  if (!selectedImage) return;
  if (!selectedImage.type.startsWith("image/")) {
    selectedImage = null;
    fileInput.value = "";
    extractButton.disabled = true;
    setStatus("Choose an image file to continue.", "error");
    return;
  }

  previewUrl = URL.createObjectURL(selectedImage);
  const image = document.createElement("img");
  image.src = previewUrl;
  image.alt = "Selected handwritten ledger preview";
  preview.append(image);
  setStatus("Ledger photo ready to scan.", "success");
});

function renderItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("No catalog items were returned.");
  }
  const cards = items.map((item) => {
    if (!item || typeof item.item !== "string" || !item.item.trim()) {
      throw new Error("The catalog response contains an invalid item.");
    }
    const card = document.createElement("article");
    const name = document.createElement("b");
    const details = document.createElement("p");
    name.textContent = item.item;
    details.textContent = [item.qty, item.price].filter(Boolean).join(" · ");
    card.append(name, details);
    return card;
  });
  products.replaceChildren(...cards);
  orderLink.href = `https://wa.me/?text=${encodeURIComponent(
    `Hi! I would like to order: ${items.map((item) => `${item.item} ${item.qty || ""}`.trim()).join(", ")}`
  )}`;
  orderLink.hidden = false;
}

extractButton.addEventListener("click", async () => {
  if (!selectedImage) {
    setStatus("Choose a ledger photo before extracting items.", "error");
    return;
  }

  extractButton.disabled = true;
  extractButton.textContent = "Reading ledger…";
  setStatus("Reading the ledger photo…");

  let items;
  let fallbackMessage = "";
  try {
    const body = new FormData();
    body.append("image", selectedImage);
    const response = await fetch("/api/extract", { method: "POST", body });
    if (!response.ok) throw new Error(`Extraction endpoint returned ${response.status}.`);
    const result = await response.json();
    if (!Array.isArray(result.items)) throw new Error("Extraction endpoint returned an invalid catalog.");
    items = result.items;
    if (result.mock) fallbackMessage = "AI isn't configured here, so a sample catalog is shown.";
  } catch (error) {
    console.warn("Ledger extraction is unavailable; showing the sample catalog.", error);
    items = sampleItems;
    fallbackMessage = "AI extraction isn't available right now, so a sample catalog is shown.";
  }

  try {
    renderItems(items);
    setStatus(fallbackMessage || "Your digital catalog is ready.", fallbackMessage ? "info" : "success");
  } catch (error) {
    console.error("Unable to display the extracted catalog.", error);
    products.replaceChildren();
    orderLink.hidden = true;
    setStatus(error.message || "The extracted catalog could not be displayed.", "error");
  } finally {
    extractButton.disabled = !selectedImage;
    extractButton.innerHTML = 'Extract items <span>↗</span>';
  }
});

window.addEventListener("pagehide", () => {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  lenis.destroy();
}, { once: true });
