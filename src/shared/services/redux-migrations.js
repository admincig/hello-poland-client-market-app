// Keys must be integers. Place latest changes at the top of the object for better readability.

export default {
  2: (state) => {
    const { news, ...rest } = state;

    return rest;
  },
  1: () => {},
};
