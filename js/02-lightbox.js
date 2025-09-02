import { galleryItems } from "./gallery-items.js";
// Change code below this line
const refs = {
  galleryList: document.querySelector(".gallery"),
};

refs.galleryList.insertAdjacentHTML("afterbegin", renderingArray(galleryItems));

function renderingArray(galleryItems) {
  const markup = galleryItems
    .map(({ preview, original, description }) => {
      return `<li class="gallery__item">
   <a class="gallery__link" href="${original}">
      <img class="gallery__image" src="${preview}" alt="${description}" />
   </a>
</li>`;
    })
    .join("");
  return markup;
}

let gallery = new SimpleLightbox(".gallery a");
gallery.on("show.simplelightbox", function () {
  // Do something…
});

// ПОНЯВ НО НЕ ПОНЯВ
