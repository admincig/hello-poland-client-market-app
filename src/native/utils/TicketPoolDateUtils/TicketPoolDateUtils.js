import PropTypes from 'prop-types';
import getDatesFromSingleEvents from './parsers/getDatesFromSingleEvents';

class TicketPoolDateUtils {
  constructor(initialProps) {
    const props = {
      ...this.constructor.defaultProps,
      ...initialProps,
    };

    const { data, locale, parsers } = props;

    this.setData(data);
    this.setLocale(locale);
    this.setParser(parsers);
  }

  checkPropTypes = (props) => {
    const { name, propTypes } = this.constructor;


    PropTypes.checkPropTypes(propTypes, props, 'prop', name);
  };

  getData = () => this.data;

  getEventsDates = () => this.parse('getDatesFromSingleEvents');

  setData = (data) => {
    this.checkPropTypes({ data });

    this.data = data;
  };

  setParser = (parser) => {
    this.checkPropTypes({ parser });

    if (!this.parsers) {
      this.parsers = {
        ...this.constructor.defaultParsers,
      };
    }

    const parsers = this.parsers;

    let parsersArray = [];

    if (Array.isArray(parser)) {
      parsersArray = [...parser];
    } else if (parser) {
      parsersArray.push(parser);
    }

    parsersArray.forEach(({ fn, name }) => {
      if (fn && name) {
        parsers[name] = fn;
      }
    });
  };

  setLocale = (locale) => {
    this.checkPropTypes({ locale });

    this.locale = locale;
  };

  log = (message, type = 'error') => console[type](`[${this.constructor.name}] ${message}`);

  parse = (parserName, ...args) => {
    if (!parserName || !this.parsers[parserName]) {
      if(parserName && parserName.length > 0) {
        this.log(`Warning: parser "${parserName}" does not exist!`);
      } else {
        this.log(`Warning: please specify parser name.`);
      }

      return null;
    }

    return this.parsers[parserName](this.data, ...args);
  };
}

TicketPoolDateUtils.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string,
    availableTicketsNumber: PropTypes.number,
    frequencyData: PropTypes.shape({
      daysOfWeek: PropTypes.arrayOf(PropTypes.number),
      daysOfMonth: PropTypes.arrayOf(PropTypes.number),
      frequency: PropTypes.number,
      frequencyType: PropTypes.string,
      startDate: PropTypes.string,
      endDate: PropTypes.string,
    }),
    startDate: PropTypes.string.isRequired,
    endDate: PropTypes.string.isRequired,
    entryStartDate: PropTypes.string,
    entryEndDate: PropTypes.string,
    sightEventId: PropTypes.number,
  })),
  locale: PropTypes.shape({}),
  parsers: PropTypes.oneOfType([
    PropTypes.shape({
      name: PropTypes.string,
      fn: PropTypes.func,
    }),
    PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string,
      fn: PropTypes.func,
    }),),
  ]),
};

TicketPoolDateUtils.defaultProps = {
  data: [],
  locale: {},
  parsers: {},
};

TicketPoolDateUtils.defaultParsers = {
  getDatesFromSingleEvents,
};

export default TicketPoolDateUtils;
