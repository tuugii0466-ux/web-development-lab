const objectTools = {
  clonePhoto(photo) {
    return { ...photo, tags: [...(photo.tags ?? [])] };
  },
  withLikes(photo, likes) {
    return { ...photo, likes };
  },
  rename(photo, name) {
    return { ...photo, name };
  },
  getNameAndPlace({ name, place }) {
    return { name, place };
  },
  withoutId({ id, ...rest }) {
    return { ...rest };
  },
  mergePhotos(photoA, photoB) {
    return { ...photoA, ...photoB, tags: [...new Set([...(photoA.tags ?? []), ...(photoB.tags ?? [])])] };
  },
  splitTags({ tags = [], ...photo }) {
    return { photo, tags: [...tags] };
  },
  pickFields(photo, ...keys) {
    return Object.fromEntries(keys.filter(key => key in photo).map(key => [key, photo[key]]));
  }
};
