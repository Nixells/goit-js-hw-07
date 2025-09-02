import { galleryItems } from "./gallery-items.js";

// Change code below this line

const refs = {
  galleryList: document.querySelector(".gallery"),
};

refs.galleryList.addEventListener("click", delugation);

refs.galleryList.insertAdjacentHTML("beforeend", renderingArray(galleryItems));

function renderingArray(galleryItems) {
  const markup = galleryItems
    .map(({ preview, original, description }) => {
      return `<li class="gallery__item">
  <a class="gallery__link">
    <img
      class="gallery__image"
      src="${preview}"
      data-source="${original}"
      alt="${description}"
    />
  </a>
</li>`;
    })
    .join("");
  return markup;
}

function delugation(evt) {
  const targ = evt.target;

  if (targ.nodeName !== "IMG") {
    return;
  }

  const bigImage = targ.dataset.source;
  modalka(bigImage);
}

function modalka(image) {
  const instance = basicLightbox.create(`
    <img src="${image}" width="800" height="600">
`);
  instance.show();

  window.addEventListener("keydown", closeModal);

  function closeModal(evt) {
    if (evt.key === "Escape") {
      instance.close();
      window.removeEventListener("keydown", closeModal);
      console.log("snay");
    }
  }
}

// COMPLETE
