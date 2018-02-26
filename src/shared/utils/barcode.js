import axios from 'axios';
const Buffer = require('buffer').Buffer; // Expo doesn't support WorkerGlobalScope outside DevTools

export const getImageAsBase64 = async (value, size) => {
  const url = `https://chart.googleapis.com/chart?cht=qr&chl=${value}&chs=${size}x${size}&chld=H|0`;

  try {
    const response = await axios.get(url, {
      baseURL: '',
      responseType: 'arraybuffer'
    });

    const { headers, data } = response;

    const image = Buffer.from(data).toString('base64');

    return `data:${headers['content-type'].toLowerCase()};base64,${image}`;
  } catch(error) {
    console.log('[BarCode]', error);

    return null;
  }
};
