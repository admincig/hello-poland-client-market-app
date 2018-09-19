// Keys must be integers. Place latest changes at the top of the object for better readability.

export default {
  12: (state) => ({
    ...state,
    cart: {
      details: [],
      entries: [],
      items: [],
      merchants: [],
      products: [],
    }
  }),
  11: (state) => state,
  10: (state) => state,
  9: (state) => {
    const { cart, tickets, user } = state;

    return {
      cart,
      profile: user,
      tickets,
    };
  },
  8: (state) => ({
    ...state,
  }),
  7: (state) => ({
    ...state,
    config: {},
  }),
  6: (state) => {
    const {
      config: {
        redirects,
        views,
      }
    } = state;

    return {
      ...state,
      config: {
        app: {},
        redirects,
        views,
      },
    };
  },
  5: (state) => ({
    ...state,
    cart: {
      sightEntries: [],
    },
    tickets: {
      barcodes: [],
      items: [],
      list: [],
    },
    user: {
      isAuthenticated: false,
      user: null,
    },
  }),
  4: () => {},
  3: () => {},
  2: () => ({}),
  1: (state) => {
    const { tickets: { ticket, tickets } } = state;

    return {
      ...state,
      tickets: {
        barcodes: [],
        items: ticket && Object.keys(ticket).length ? [ticket] : [],
        list: tickets,
        ticket: undefined,
        tickets: undefined,
      },
    };
  },
};
