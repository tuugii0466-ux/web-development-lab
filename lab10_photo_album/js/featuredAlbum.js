class FeaturedAlbum extends Album {
  get featuredPhotos() {
    return this.photos.toSorted((a, b) => (b.likes ?? 0) - (a.likes ?? 0)).slice(0, 3);
  }
}
