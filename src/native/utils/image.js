import ImagePlaceholder from '../assets/photo-placeholder.png';

export function getImage(image) {
  if (image && (image.vga || image.original)) {
    return { uri: image.qvg || image.original };
  }

  return ImagePlaceholder;
}

export function getImageVariant(data, variant) {
  if (data) {
    let uri = '';

    if (typeof data === 'string' && data.length) {
      uri = data;
    }

    const DMSImageURI = data[variant] || data.original;

    if (DMSImageURI && DMSImageURI.length) {
      uri = DMSImageURI
    }

    if (uri && uri.length) {
      return { uri };
    }
  }

  return ImagePlaceholder;
}
