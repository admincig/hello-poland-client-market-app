// Keys must be integers. Place latest changes at the top of the object for better readability.

export default {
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
