import { Component } from 'react';
import PropTypes from 'prop-types';
import _find from 'lodash/find';
import getISOStringWithoutSeconds from './utils/getISOStringWithoutSeconds';

class TicketModalController extends Component {
  constructor(props) {
    super(props);

    this.state = {
      activeStep: this.getActiveStep(),
      date: this.getInitialDate(),
      entries: {}, // [entryId]: { [propName]: * }
      checkedAgreements: {}, // [agreementId]: checked<Boolean>
    };
  }

  getActiveStep = () => {
    const { poolDefinitions } = this.props;

    if (this.isPoolValid()) {
      return 0;
    }

    const isPoolSingle = this.isPoolSingle();
    const isPoolCyclic = this.isPoolCyclic(poolDefinitions[0]);

    if (isPoolSingle && isPoolCyclic) {
      return 3;
    }

    return 1;
  };

  getInitialDate = () => {
    const { poolDefinitions } = this.props;
    const isPoolValid = this.isPoolValid(poolDefinitions);
    const isPoolSingle = this.isPoolSingle(poolDefinitions);
    const isPoolCyclic = this.isPoolCyclic(poolDefinitions[0]);

    if (isPoolValid && isPoolSingle && !isPoolCyclic) {
      return new Date(poolDefinitions[0].startDate)
    }

    return new Date();
  };

  getTotalPrice = () => {
    const { entries } = this.state;
    const { poolDefinitions } = this.props;

    return Object.keys(entries).reduce((acc, entryId) => {
      debugger;
      const entry = _find(poolDefinitions, ({ ticketDefinitions }) => );
      const { quantity } = entries[entryId];

      let total = 0;

      if (quantity) {
        total = entry.price * quantity;
      }

      return acc + total;
    }, 0);
  };

  getTotalTicketsQty = () => {
    const { entries } = this.state;
    return Object.values(entries).reduce((sum, { quantity }) => sum + quantity, 0);
  };

  getEntriesByPropName = (propertyName) => {
    const { entries } = this.state;

    return Object.keys(entries).reduce((acc, entryId) => {
      const propertyValue = entries[entryId][propertyName];

      if (propertyValue !== undefined) {
        acc[entryId] = propertyValue;
      }

      return acc;
    }, {});
  };

  isPoolCyclic = (poolDefinition) => !!poolDefinition.frequencyData;

  isPoolSingle = () => {
    const { poolDefinitions } = this.props;

    return poolDefinitions.length === 1;
  };

  isPoolValid = () => {
    const { poolDefinitions } = this.props;

    return Array.isArray(poolDefinitions) && poolDefinitions.length > 0;
  };

  generateCartItem = () => {
    const { date, entries } = this.state;
    const { poolDefinition, sightEvent } = this.props;
    const { ticketDefinitions } = poolDefinition;

    const entriesArray = Object.keys(entries).map((entryId) => {
      const entry = _find(ticketDefinitions, { id: +entryId });
      return {
        id: entry.id,
        name: entry.name,
        price: entry.price,
        quantity: entries[entryId].quantity,
        date: getISOStringWithoutSeconds(date),
      };
    });

    return {
      id: sightEvent.id,
      name: sightEvent.name,
      city: sightEvent.city,
      entries: entriesArray,
    };
  };

  nextStep = (step = 1) => {
    this.setState(state => ({
      activeStep: state.activeStep + step,
    }));
  };

  prevStep = (step = 1) => {
    this.setState(state => ({
      activeStep: state.activeStep - step,
    }));
  };

  handleNextButtonClick = () => {
    const { activeStep } = this.state;
    const { steps, onSubmit } = this.props;

    if (this.isPoolValid()) {
      if (activeStep <= steps - 1) {
        let step;

        if (activeStep === 1 && this.isPoolSingle()) {
          step = 2;
        }

        this.nextStep(step);
      } else if (onSubmit) {
        const cartItem = this.generateCartItem();
        onSubmit(cartItem);
      }
    }
  };

  handlePrevButtonClick = () => {
    const { activeStep } = this.state;

    if (activeStep > 1) {
      let step;

      if (activeStep === 3 && this.isPoolSingle()) {
        step = 2;
      }

      this.prevStep(step);
    }
  };

  handleDateChange = (date) => {
    this.setState({ date });
  };

  handleEntryChange = (id, values) => {
    this.setState(state => ({
      entries: {
        ...state.entries,
        [id]: {
          ...state.entries[id],
          ...values,
        },
      },
    }));
  };

  handleAgreementChange = (agreementId, value) => {
    this.setState(state => ({
      checkedAgreements: {
        ...state.checkedAgreements,
        [agreementId]: value,
      },
    }));
  };

  render() {
    const { children, ...props } = this.props;

    return children({
      ...props,
      ...this.state,
      totalPrice: this.getTotalPrice(),
      totalTicketsQty: this.getTotalTicketsQty(),
      handleAgreementChange: this.handleAgreementChange,
      handleEntryChange: this.handleEntryChange,
      handleDateChange: this.handleDateChange,
      handlePrevButtonClick: this.handlePrevButtonClick,
      handleNextButtonClick: this.handleNextButtonClick,
      getEntriesByPropName: this.getEntriesByPropName,
    });
  }
}

TicketModalController.propTypes = {
  children: PropTypes.func.isRequired,
  poolDefinitions: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    ticketDefinitions: PropTypes.arrayOf((
      PropTypes.shape({})
    )).isRequired,
    frequencyData: PropTypes.shape({}).isRequired,
    startDate: PropTypes.string.isRequired,
  })).isRequired,
  sightEvent: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
  }).isRequired,
  steps: PropTypes.number,
  onSubmit: PropTypes.func.isRequired,
};

TicketModalController.defaultProps = {
  steps: 1,
};


export default TicketModalController;
