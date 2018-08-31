import TicketPoolDateUtils from './TicketPoolDateUtils';
import ticketPoolSchema from './mocks/ticketPoolDefinitionSchema';
// To properly test prop validation console.log should be overridden in Jest configuration.
// See: https://bit.ly/2Nxjs4C


describe('initialization', () => {
  it('should initialize class with default values', () => {
    const utils = new TicketPoolDateUtils();
    const expectedValue = [];

    expect(utils.getData()).toEqual(expectedValue);
  });

  it('should initialize class with props provided in constructor', () => {
    const data = [ticketPoolSchema];
    const expectedValue = [...data];
    const utils = new TicketPoolDateUtils({ data });

    expect(utils.getData()).toEqual(expectedValue);
  });

  it('should throw on prop validation error', () => {
    const consoleError = jest.spyOn(global.console, 'error');
    const utils = new TicketPoolDateUtils();
    const data = [{
      ...ticketPoolSchema,
      startDate: null,
    }];

    utils.setData(data);

    expect(consoleError).toHaveBeenCalled();
  });

  // it('should set new ticket pool parser', () => {
  //   const utils = new TicketPoolDateUtils();
  //
  //   expect(utils.setParser()).not.toThrowError();
  // })
});

describe('parser invocation', () => {
  it('should inform about missing parser', () => {
    const consoleError = jest.spyOn(global.console, 'error');
    const utils = new TicketPoolDateUtils();

    utils.parse();

    expect(consoleError).toHaveBeenCalled();
  });

  it('should return null if parser was not found', () => {
    const utils = new TicketPoolDateUtils();

    expect(utils.parse()).toBeNull();
  });

  it('should return parsed value', () => {
    const wackyParser = (items) => items.map(({ id }) => ({ id }));
    const data = [
      ticketPoolSchema,
      { ...ticketPoolSchema, id: 2 }
    ];
    const expectedValue = [
      { id: 1 },
      { id: 2 },
    ];

    const utils = new TicketPoolDateUtils({
      data,
      parsers: { fn: wackyParser, name: 'wackyParser' }
    });

    expect(utils.parse('wackyParser')).toEqual(expectedValue);
  });
});
