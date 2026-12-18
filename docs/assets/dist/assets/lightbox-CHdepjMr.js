const imageSelector = ':scope > img:not([slot^="lightbox-"]), :scope > p > img';
function control(part, label, text) {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("part", part);
  button.setAttribute("aria-label", label);
  button.textContent = text;
  return button;
}
function attachLightbox(gallery, root) {
  const dialog = document.createElement("dialog");
  dialog.setAttribute("part", "lightbox");
  dialog.setAttribute("aria-label", "Image gallery");
  const close = control("lightbox-close", "Close image", "×");
  const previous = control("lightbox-prev", "Previous image", "‹");
  const next = control("lightbox-next", "Next image", "›");
  close.autofocus = true;
  const stage = document.createElement("div");
  stage.setAttribute("part", "lightbox-image");
  const preloadSlot = document.createElement("slot");
  preloadSlot.name = "lightbox-preload";
  const activeSlot = document.createElement("slot");
  activeSlot.name = "lightbox-active";
  stage.append(preloadSlot, activeSlot);
  dialog.append(close, previous, stage, next);
  const previews = /* @__PURE__ */ new Map();
  root.append(dialog);
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const enhanced = /* @__PURE__ */ new Map();
  const getImages = () => Array.from(gallery.querySelectorAll(imageSelector));
  let images = [];
  let activeIndex = 0;
  let trigger;
  function restoreImage(image, attributes) {
    for (const [name, value] of attributes) {
      if (value === null) image.removeAttribute(name);
      else image.setAttribute(name, value);
    }
    enhanced.delete(image);
  }
  function enhanceImages() {
    const current = new Set(getImages());
    for (const [image, attributes] of enhanced) {
      if (!current.has(image)) restoreImage(image, attributes);
    }
    for (const image of current) {
      if (enhanced.has(image)) continue;
      const attributes = /* @__PURE__ */ new Map([
        ["tabindex", "0"],
        ["role", "button"],
        ["aria-haspopup", "dialog"],
        ["aria-label", image.alt ? `Open image: ${image.alt}` : "Open image"]
      ]);
      enhanced.set(image, new Map(
        Array.from(attributes.keys(), (name) => [name, image.getAttribute(name)])
      ));
      for (const [name, value] of attributes) image.setAttribute(name, value);
    }
  }
  function wrapIndex(index) {
    return (index + images.length) % images.length;
  }
  function prepareImage(index, active) {
    let preview = previews.get(index);
    if (!preview) {
      const source = images[index];
      preview = document.createElement("img");
      preview.alt = source.alt;
      preview.loading = "eager";
      preview.decoding = "async";
      preview.src = source.getAttribute("data-src") || source.src || source.currentSrc;
      previews.set(index, preview);
    }
    preview.slot = active ? "lightbox-active" : "lightbox-preload";
    if (active) preview.removeAttribute("aria-hidden");
    else preview.setAttribute("aria-hidden", "true");
    if (preview.parentElement !== gallery) gallery.append(preview);
  }
  function showImage(index) {
    activeIndex = wrapIndex(index);
    const needed = /* @__PURE__ */ new Set([activeIndex, wrapIndex(activeIndex - 1), wrapIndex(activeIndex + 1)]);
    for (const [imageIndex, preview] of previews) {
      if (!needed.has(imageIndex)) {
        preview.remove();
        previews.delete(imageIndex);
      }
    }
    for (const imageIndex of needed) prepareImage(imageIndex, imageIndex === activeIndex);
    previous.hidden = next.hidden = images.length < 2;
  }
  function clearPreviews() {
    for (const preview of previews.values()) preview.remove();
    previews.clear();
  }
  function openImage(image) {
    images = getImages().filter((item) => item.getClientRects().length > 0);
    const index = images.indexOf(image);
    if (index < 0 || dialog.open) return;
    trigger = image;
    showImage(index);
    dialog.showModal();
  }
  gallery.addEventListener("click", (event) => {
    if (event.target instanceof HTMLImageElement && enhanced.has(event.target)) {
      openImage(event.target);
    }
  }, options);
  gallery.addEventListener("keydown", (event) => {
    if (event.target instanceof HTMLImageElement && enhanced.has(event.target) && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openImage(event.target);
    }
  }, options);
  close.addEventListener("click", () => dialog.close(), options);
  previous.addEventListener("click", () => showImage(activeIndex - 1), options);
  next.addEventListener("click", () => showImage(activeIndex + 1), options);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  }, options);
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showImage(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
    }
  }, options);
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    clearPreviews();
    trigger?.focus();
    trigger = void 0;
  }, options);
  const observer = new MutationObserver(enhanceImages);
  observer.observe(gallery, { childList: true, subtree: true });
  enhanceImages();
  return () => {
    observer.disconnect();
    listeners.abort();
    clearPreviews();
    for (const [image, attributes] of enhanced) restoreImage(image, attributes);
    if (dialog.open) dialog.close();
    dialog.remove();
  };
}
export {
  attachLightbox
};
//# sourceMappingURL=lightbox-CHdepjMr.js.map
