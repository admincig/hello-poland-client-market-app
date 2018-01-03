import {
  helpers,
  name,
  selectors,
} from './config';

const {
  parseRedirection,
} = helpers;

const {
  getAppConfig,
  getElements,
  getParsedRedirects,
  getRedirects,
  getState,
  getViews,
  getSubviews,
  getViewByName,
  getViewUrlMap,
  getViewsAsArray,
} = selectors;

/*
 * MODEL
 */

const one = {
  id: 11,
  component: 'One',
  path: '/three/two/one',
  subviews: [],
  elements: [],
};

const two = {
  id: 12,
  component: 'Two',
  path: '/three/two',
  subviews: [11],
  elements: ['ElemOne', 'ElemTwo'],
};

const three = {
  id: 13,
  component: 'Three',
  path: '/two/three',
  subviews: [12, 5],
  elements: [],
};

const redirOne = {
  id: 1,
  from: '/abc',
  to: '/def',
};

const redirTwo = {
  id: 2,
  from: 1234,
  to: 5678,
};

const redirThree = {
  id: 3,
  from: 13,
  to: 11,
};

const redirThreeExpected = {
  id: 3,
  from: three.path,
  to: one.path,
};

const redirFour = {
  id: 4,
  to: 12,
};

const redirFourExpected = {
  id: 4,
  to: two.path,
};

const views = {
  11: one,
  12: two,
  13: three,
};

const redirects = [
  redirOne,
  redirTwo,
  redirThree,
  redirFour,
];

const json = {
  key: 'value',
  prop: 123,
};

const state = {
  [name]: {
    json,
    views,
    redirects,
  },
};

/*
 * HELPERS
 */

describe('parseRedirection', () => {
  test('should return undefined if value argument is not defined', () => {
    expect(parseRedirection()).toBeUndefined();
  });

  test('should return null if returned value is not a string', () => {
    const f = function test() {};

    expect(parseRedirection(true)).toBeNull();
    expect(parseRedirection(false)).toBeNull();
    expect(parseRedirection(null)).toBeNull();
    expect(parseRedirection(Symbol('foo'))).toBeNull();
    expect(parseRedirection({})).toBeNull();
    expect(parseRedirection([])).toBeNull();
    expect(parseRedirection(() => {})).toBeNull();
    expect(parseRedirection(f)).toBeNull();
  });

  test('should return null if value argument is a number and view[value] is not found', () => {
    expect(parseRedirection(1)).toBeNull();
    expect(parseRedirection(1, null)).toBeNull();
    expect(parseRedirection(1, undefined)).toBeNull();
  });

  test('should return null if view[value].path does not return a string', () => {
    const v = {
      1: {},
      2: {
        path: 1,
      },
    };

    expect(parseRedirection(1, v)).toBeNull();
    expect(parseRedirection(2, v)).toBeNull();
  });

  test('should return value argument if it is a string', () => {
    expect(parseRedirection('example')).toBe('example');
  });

  test('should return view[value].path if it is found and it is a string', () => {
    const v = {
      1: {
        path: 'example',
      },
    };

    expect(parseRedirection(1, v)).toBe('example');
  });
});

/*
 * SELECTORS
 */

describe('getState', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getState();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test(`should return undefiend if state[${name}] is not present`, () => {
    expect(getState({})).toBeUndefined();
  });

  test(`should return state[${name}] value if it exists`, () => {
    const s = {
      [name]: {},
    };

    expect(getState(s)).toEqual(s[name]);
  });
});

describe('getAppConfig', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getAppConfig();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test(`should return {} if state[${name}] is not present`, () => {
    const s = {
      [name]: {},
    };

    expect(getAppConfig(s)).toEqual({});
  });

  test('should return app config contents from state', () => {
    const s = {
      [name]: {
        app: {
          key: 'value',
          prop: 123,
        },
      },
    };

    expect(getAppConfig(s)).toEqual(s[name].app);
  });
});

describe('getElements', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getElements();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test('should return [] when no view was found', () => {
    expect(getElements(state)).toEqual([]);
    expect(getElements(state, 'example')).toEqual([]);
  });

  test('should return list of view elements if view was found', () => {
    expect(getElements(state, one.component)).toEqual(one.elements);
    expect(getElements(state, two.component)).toEqual(two.elements);
  });
});

describe('getRedirects', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getRedirects();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test(`should return [] if redirects are not present in '${name}' state`, () => {
    const s = {
      [name]: {},
    };

    expect(getRedirects(s)).toEqual([]);
  });

  test('should return value of redirects property from state', () => {
    const s = {
      [name]: {
        redirects: [],
      },
    };

    expect(getRedirects(s)).toEqual(s[name].redirects);

    s[name].redirects = [
      { id: 1 },
      { id: 2 },
    ];

    expect(getRedirects(s)).toEqual(s[name].redirects);
  });
});

describe('getViews', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getViews();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test(`should return {} if views are not present in '${name}' state`, () => {
    const s = {
      [name]: {},
    };

    expect(getViews(s)).toEqual({});
  });

  test('should return value of views from state', () => {
    const s = {
      [name]: {
        views: undefined,
      },
    };

    s[name].views = {};

    expect(getViews(s)).toEqual(s[name].views);

    s[name].views = {
      1: {},
      2: {},
    };

    expect(getViews(s)).toEqual(s[name].views);
  });
});

describe('getParsedRedirects', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getParsedRedirects();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test('should return [] if there are no redirects', () => {
    const s = {
      [name]: {},
    };

    expect(getParsedRedirects(s)).toEqual([]);

    s[name].redirects = [];

    expect(getParsedRedirects(s)).toEqual([]);
  });

  test('should not return incorrect internal redirects', () => {
    const expected = [
      redirOne,
      redirThreeExpected,
      redirFourExpected,
    ];

    expect(getParsedRedirects(state)).toEqual(expected);
  });
});

describe('getSubviews', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getSubviews();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test('should return [] if specified view does not have any subviews', () => {
    expect(getSubviews(state, 'One')).toEqual([]);
  });

  test('should return list of nested subviews', () => {
    expect(getSubviews(state, 'Three')).toEqual([two]);
  });
});

describe('getViewByName', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getViewByName();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test('should return undefined if views were not found', () => {
    expect(getViewByName(state)).toBeUndefined();
    expect(getViewByName(state, null)).toBeUndefined();
    expect(getViewByName(state, undefined)).toBeUndefined();
    expect(getViewByName(state, 'Five')).toBeUndefined();
  });

  test('should return view object by given name', () => {
    expect(getViewByName(state, 'One')).toEqual(one);
    expect(getViewByName(state, 'Three')).toEqual(three);
  });
});

describe('getViewUrlMap', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getViewUrlMap();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test('should return {} if no view names are passed', () => {
    expect(getViewUrlMap(state)).toEqual({});
  });

  test('should return {} if no views were found', () => {
    expect(getViewUrlMap(state, ['example'])).toEqual({});
  });

  test('should return only found URLs', () => {
    const expected = {
      [two.component]: two.path,
      [three.component]: three.path,
    };

    const viewNames = [
      two.component,
      three.component,
      'example',
    ];

    expect(getViewUrlMap(state, viewNames)).toEqual(expected);
  });
});

describe('getViewsAsArray', () => {
  test('should throw on undefined state', () => {
    expect(() => {
      getViewsAsArray();
    }).toThrow(`Cannot read property '${name}' of undefined`);
  });

  test('should return [] if there are no views', () => {
    const s = {
      [name]: {},
    };

    expect(getViewsAsArray(s)).toEqual([]);

    s[name].views = [];

    expect(getViewsAsArray(s)).toEqual([]);
  });

  test('should return list of all available views', () => {
    expect(getViewsAsArray(state)).toEqual([one, two, three]);
  });
});
