import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as cartActions,
  selectors as cartSelectors,
} from '@hello-poland/commons/redux/cart';
import {
  actions as sightEventsActions,
  selectors as sightEventsSelectors,
} from '@hello-poland/commons/redux/sightEvents';
import TicketModalController from './TicketModalController';
import FALLBACK_TYPES from './fallbackTypes';

class TicketModalStateConnector extends React.Component {
  state = {
    isFetching: false,
    hasCatchError: false,
    hasRequestError: false,
  };

  componentDidCatch(error, info) {
    const hasFallback = this.hasFallback();

    console.log('catched!', error, info);
    if (hasFallback) {
      this.setState({ hasCatchError: true });
    }
  }

  componentDidMount() {
    const { open, sightEvent, sightEventId } = this.props;

    if (open && sightEvent.id !== sightEventId) {
      this.fetchSightEventById(sightEventId);
    }
  }

  componentDidUpdate(prevProps) {
    const { sightEventId: prevSightEventId } = prevProps;
    const { open, sightEventId, sightEvent } = this.props;

    if (open && prevSightEventId !== sightEventId && sightEvent.id !== sightEventId) {
      this.fetchSightEventById(sightEventId);
    }
  }

  hasError = () => {
    const { sightEvent, sightEventId } = this.props;
    const { hasCatchError, hasRequestError } = this.state;

    console.log('hasError', hasCatchError, hasRequestError, sightEvent.id !== sightEventId);
    // return hasCatchError || hasRequestError || sightEvent.id !== sightEventId;
    return hasCatchError || hasRequestError;
  };

  hasFallback = () => !!this.props.fallback;

  isFallbackRequired = () => {
    const hasError = this.hasError();
    const hasFallback = this.hasFallback();
    const isLoading = this.isLoading();

    console.log('isFallbackRequired', hasFallback, isLoading, hasError);
    return hasFallback && (isLoading || hasError);
  };

  isLoading = () => this.state.isFetching;

  fetchSightEventById = (id) => {
    const { fetchSightEvent } = this.props;

    setTimeout(() => {
    // fetchSightEvent({
    //   id,
    //   onError: this.handleFetchError,
    //   onSuccess: this.handleFetchSuccess,
    // });
    this.handleFetchSuccess();
    }, 1000);

    this.handleFetchRequest();
  };

  fetchAvailableTicketsByDate = ({ id, date }) => {
    const { fetchAvailableTickets } = this.props;
    const query = { date };

    fetchAvailableTickets({ id, query });
  };

  handleFallback = () => {
    const { fallback } = this.props;
    const hasError = this.hasError();
    const isLoading = this.isLoading();

    const cb = {};

    if (isLoading) {
      cb.type = FALLBACK_TYPES.LOADING;
    } else if (hasError) {
      cb.type = FALLBACK_TYPES.ERROR;
    }

    return fallback(cb);
  };

  handleFetchError = () => this.setState({ hasRequestError: true, isFetching: false });

  handleFetchRequest = () => this.setState({ hasRequestError: false, isFetching: true });

  handleFetchSuccess = () => this.setState({ hasRequestError: false, isFetching: false });

  handleSubmit = (cartItem) => {
    const { addItemToCart, onSubmit } = this.props;

    addItemToCart(cartItem);

    if (onSubmit) {
      onSubmit(cartItem);
    }
  };

  render() {
    const {
      availableTickets, cartItem, children, open, sightEvent,
    } = this.props;
    const isFallbackRequired = this.isFallbackRequired();

    if (!open) {
      return null;
    }

    debugger;
    if (isFallbackRequired) {
      return this.handleFallback();
    }

    return (
      <TicketModalController
        cartItem={cartItem}
        fetchAvailableTickets={this.fetchAvailableTicketsByDate}
        onSubmit={this.handleSubmit}
        sightEvent={sightEvent}
        availableTickets={availableTickets}
      >
        {children}
      </TicketModalController>
    );
  }
}

TicketModalStateConnector.propTypes = {
  addItemToCart: PropTypes.func.isRequired,
  availableTickets: PropTypes.shape({}),
  cartItem: PropTypes.shape({}),
  cartItemId: PropTypes.number,
  fallback: PropTypes.func,
  fetchAvailableTickets: PropTypes.func.isRequired,
  fetchSightEvent: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  open: PropTypes.bool,
  sightEvent: PropTypes.shape({}),
  sightEventId: PropTypes.number.isRequired,
};

TicketModalStateConnector.defaultProps = {
  onSubmit: null,
  cartItemId: null,
  cartItem: {},
  fallback: null,
  open: false,
  sightEvent: {},
  ticketPools: {},
};

const mapStateToProps = (state, { cartItemId }) => ({
  availableTickets: sightEventsSelectors.getAvailableTickets(state),
  cartItem: cartSelectors.getCartItem(state, cartItemId),
  sightEvent: sightEventsSelectors.getSightEvent(state),
});

const mapDispatchToProps = {
  addItemToCart: cartActions.cartItemAdd,
  fetchAvailableTickets: sightEventsActions.fetchAvailableTickets,
  fetchSightEvent: sightEventsActions.fetchItem,
};

export default compose(
  connect(mapStateToProps, mapDispatchToProps),
)(TicketModalStateConnector);

