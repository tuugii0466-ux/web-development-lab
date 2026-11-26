const initialPhotos = [
  { id: 1, name: "Хөвсгөлийн өглөө", place: "Хөвсгөл", date: "2026-06-12", likes: 8, tags: ["нуур", "байгаль"], url: "" },
  { id: 2, name: "Талын уудам", place: "Дорнод", date: "2026-05-20", likes: 5, tags: ["тал", "аялал"], url: "" },
  { id: 3, name: "Хотын гэрэл", place: "Улаанбаатар", date: "2026-07-01", likes: 12, tags: ["хот"], url: "" },
  { id: 4, name: "Элсэн манхан", place: "Өмнөговь", date: "2026-04-15", likes: 3, tags: ["говь"], url: "" }
];

let album = new FeaturedAlbum(initialPhotos);

function currentList() {
  return album.photos;
}

function makeCard(photo) {
  const article = document.createElement("article");
  article.className = "photo-card";

  const image = document.createElement("div");
  image.className = "photo-image";
  if (photo.url) {
    image.style.backgroundImage = `linear-gradient(#0001,#0001), url("${photo.url.replace(/["\\]/g, "")}")`;
  }

  const content = document.createElement("div");
  content.className = "photo-content";

  const meta = document.createElement("div");
  meta.className = "photo-meta";
  meta.textContent = `${photo.place} · ${photo.date}`;

  const title = document.createElement("h3");
  title.textContent = photo.name;

  const actions = document.createElement("div");
  actions.className = "photo-actions";

  const tags = document.createElement("span");
  tags.className = "tag";
  tags.textContent = (photo.tags ?? []).join(" · ") || "tag байхгүй";

  const likeButton = document.createElement("button");
  likeButton.type = "button";
  likeButton.className = "like-button";
  likeButton.dataset.likeId = String(photo.id);
  likeButton.textContent = `♥ ${photo.likes ?? 0} like`;

  actions.append(tags, likeButton);
  content.append(meta, title, actions);
  article.append(image, content);
  return article;
}

function renderCards(photos, container) {
  container.replaceChildren(...photos.map(makeCard));
}

function render() {
  const allPhotos = currentList();
  const normalContainer = document.getElementById("photoCards");
  const featuredContainer = document.getElementById("featuredCards");
  const featuredArea = document.getElementById("featuredArea");

  const featured = album.featuredPhotos;
  const featuredIds = new Set(featured.map(photo => photo.id));
  const normal = allPhotos.filter(photo => !featuredIds.has(photo.id));

  renderCards(featured, featuredContainer);
  renderCards(normal, normalContainer);
  featuredArea.hidden = featured.length === 0;
  document.getElementById("emptyState").hidden = allPhotos.length !== 0;
  document.getElementById("photoCount").textContent = `${allPhotos.length} зураг`;
  drawPlaceChart(allPhotos);
}

document.getElementById("gallery").addEventListener("click", event => {
  const button = event.target.closest("[data-like-id]");
  if (!button) return;
  const id = Number(button.dataset.likeId);
  album.like(id);
  render();
});

function drawPlaceChart(photos) {
  const canvas = document.getElementById("placeChart");
  const ctx = canvas.getContext("2d");
  const grouped = Object.groupBy(photos, photo => photo.place || "Тодорхойгүй");
  const entries = Object.entries(grouped).map(([place, items]) => [place, items.length]);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (entries.length === 0) {
    ctx.fillStyle = "#647575";
    ctx.font = "16px sans-serif";
    ctx.fillText("Одоогоор харуулах өгөгдөл алга.", 25, 45);
    return;
  }

  const max = Math.max(...entries.map(([, count]) => count), 1);
  const barWidth = Math.min(110, (canvas.width - 70) / entries.length - 18);
  const gap = (canvas.width - 60 - barWidth * entries.length) / entries.length;
  entries.forEach(([place, count], index) => {
    const x = 35 + index * (barWidth + gap);
    const height = (count / max) * 175;
    const y = 205 - height;
    ctx.fillStyle = "#0d9488";
    ctx.fillRect(x, y, barWidth, height);
    ctx.fillStyle = "#102a2a";
    ctx.font = "bold 15px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(count), x + barWidth / 2, y - 9);
    ctx.font = "12px sans-serif";
    ctx.fillStyle = "#475569";
    ctx.fillText(place.length > 12 ? place.slice(0, 11) + "…" : place, x + barWidth / 2, 230);
  });
}

document.getElementById("photoForm").addEventListener("submit", event => {
  event.preventDefault();
  const nameInput = document.getElementById("photoName");
  const placeInput = document.getElementById("photoPlace");
  const dateInput = document.getElementById("photoDate");
  const urlInput = document.getElementById("photoUrl");
  const status = document.getElementById("formStatus");

  const nameResult = validateName(nameInput.value);
  const placeResult = validateName(placeInput.value);
  const dateValid = Boolean(dateInput.value);
  const urlValid = !urlInput.value || /^https?:\/\/\S+\.\S+/i.test(urlInput.value);

  document.getElementById("nameError").textContent = nameResult.message;
  document.getElementById("placeError").textContent = placeResult.valid ? "" : "Байршил 2–50 тэмдэгт, тоогүй байна.";
  document.getElementById("dateError").textContent = dateValid ? "" : "Огноо сонгоно уу.";
  document.getElementById("urlError").textContent = urlValid ? "" : "Зургийн URL зөв биш байна.";
  nameInput.classList.toggle("invalid", !nameResult.valid);
  placeInput.classList.toggle("invalid", !placeResult.valid);
  dateInput.classList.toggle("invalid", !dateValid);
  urlInput.classList.toggle("invalid", !urlValid);

  if (!nameResult.valid || !placeResult.valid || !dateValid || !urlValid) {
    status.textContent = "Алдаатай талбаруудыг шалгана уу.";
    status.className = "status failure";
    return;
  }

  try {
    album.add({
      name: nameInput.value.trim(),
      place: placeInput.value.trim(),
      date: dateInput.value,
      url: urlInput.value.trim()
    });
    event.target.reset();
    status.textContent = "Зураг амжилттай нэмэгдлээ!";
    status.className = "status success";
    render();
  } catch (error) {
    status.textContent = error.message;
    status.className = "status failure";
  }
});

console.log("photoTools uniquePlaces:", photoTools.uniquePlaces(currentList()));
console.log("objectTools getNameAndPlace:", objectTools.getNameAndPlace(currentList()[0]));
console.log("bugTests() гэж Console дээр бичиж 3 алдааг шалгаарай.");
render();
