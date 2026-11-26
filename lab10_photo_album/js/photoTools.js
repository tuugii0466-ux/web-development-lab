const photoTools = {
  byPlace(photos, place) {
    return photos.filter(photo => photo.place?.toLowerCase() === String(place).toLowerCase());
  },
  byLikes(photos, minLikes = 1) {
    return photos.filter(photo => (photo.likes ?? 0) >= minLikes);
  },
  sortByDate(photos) {
    return photos.toSorted((a, b) => new Date(b.date) - new Date(a.date));
  },
  sortByLikes(photos) {
    return photos.toSorted((a, b) => (b.likes ?? 0) - (a.likes ?? 0));
  },
  titles(photos) {
    return photos.map(photo => photo.name);
  },
  uniquePlaces(photos) {
    return [...new Set(photos.map(photo => photo.place))];
  },
  addTag(photos, id, tag) {
    return photos.map(photo => photo.id === id
      ? { ...photo, tags: [...(photo.tags ?? []), tag] }
      : { ...photo, tags: [...(photo.tags ?? [])] });
  },
  removeById(photos, id) {
    return photos.filter(photo => photo.id !== id);
  }
};
