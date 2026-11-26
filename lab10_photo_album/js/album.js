class Album {
  #photos;

  constructor(photos = []) {
    this.#photos = photos.map(photo => structuredClone(photo));
  }

  get size() {
    return this.#photos.length;
  }

  get photos() {
    return structuredClone(this.#photos);
  }

  find(id) {
    const photo = this.#photos.find(item => item.id === id);
    return photo ? structuredClone(photo) : undefined;
  }

  add(photo) {
    const copy = structuredClone(photo);
    const maxId = this.#photos.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
    if (copy.id === undefined || copy.id === null) copy.id = maxId + 1;
    if (this.#photos.some(item => item.id === copy.id)) {
      throw new Error(`ID ${copy.id} аль хэдийн байна.`);
    }
    if (!Number.isFinite(copy.likes)) copy.likes = 0;
    if (!Array.isArray(copy.tags)) copy.tags = [];
    this.#photos.push(copy);
    return structuredClone(copy);
  }

  remove(id) {
    const before = this.#photos.length;
    this.#photos = this.#photos.filter(photo => photo.id !== id);
    return this.#photos.length !== before;
  }

  like(id) {
    const photo = this.#photos.find(item => item.id === id);
    if (!photo) return false;
    photo.likes = (Number(photo.likes) || 0) + 1;
    return structuredClone(photo);
  }

  toJSON() {
    return JSON.stringify(this.#photos);
  }

  static from(json) {
    const parsed = typeof json === "string" ? JSON.parse(json) : json;
    if (!Array.isArray(parsed)) throw new TypeError("Album JSON нь массив байх ёстой.");
    return new Album(parsed);
  }
}
