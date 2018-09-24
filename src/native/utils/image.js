import ImagePlaceholder from '../assets/photo-placeholder.png';

export function getImage(image) {
  if (image && (image.vga || image.original)) {
    return { uri: image.qvg || image.original };
  }

  return ImagePlaceholder;
}
