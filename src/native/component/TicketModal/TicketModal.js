import React, {Component} from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import format from 'date-fns/format';
import theme from '../../services/native-base-theme/variables/platform';
import BackButton from '../../container/back-button/back-button';
import { ModalContainer, ModalContent, ModalHeader } from '../modal-view/index'
import HumongousButton from '../humongous-button';
import TicketModalController from './TicketModalController';
import AgreementsView from './AgreementsView';
import CalendarView from './CalendarView';
import DetailsView from './DetailsView';
import EntryPickerView from './EntryPickerView';
import ErrorView from './ErrorView';
import i18n from './i18n/pl';

const classes = StyleSheet.create({
  container: {
    backgroundColor: '#fcfcfc',
  },
  content: {
    paddingBottom: 74,
  },
  contentFlexed: {
    flex: 1,
  },
  header: {
    backgroundColor: theme.cardDefaultBg,
  },
});

class TicketModal extends Component {
  state = {
    activeMonth: (new Date()).getMonth(),
  };

  getAvailableDatesAsMarkedDates = (activeMonth, availableDates) => {
    const d = availableDates.reduce((acc, date) => {
      return {
        ...acc,
        [date]: {
          disabled: false,
        },
      };
    }, {});

    console.log('getAvailableDatesAsMarkedDates', availableDates, d);
    return d;
  };

  render() {
    const {
      cartItem, poolDefinitions, sightEvent, onClose, onSubmit, ...props
    } = this.props;
    const { activeMonth } = this.state;

    return (
      <TicketModalController
        cartItem={cartItem}
        poolDefinitions={poolDefinitions}
        sightEvent={sightEvent}
        onSubmit={onSubmit}
      >
        {({
            activeStep, checkedAgreements, date, isNextButtonActive, isPrevButtonActive,
            totalPrice, totalTicketsQty, poolId,
            getEntriesByPropName, getTicketDefinitions, handleAgreementChange, handleDateChange,
            handleEntryChange, handleNextButtonClick, handlePrevButtonClick,
          }) => {
          const entriesQty = getEntriesByPropName('quantity');

          return (
            <ModalContainer
              style={classes.container}
              {...props}
              onRequestClose={onClose}
            >
              <ModalHeader
                leftComponent={isPrevButtonActive
                  ? <BackButton onPress={handlePrevButtonClick}/>
                  : null
                }
                noBorder
                noShadow
                onClosePress={onClose}
                style={classes.header}
              />
              <ModalContent style={activeStep === 0 ? classes.contentFlexed : classes.content}>
                <DetailsView
                  date={date ? format(date, 'dd.MM.YYYY HH:mm') : null}
                  location={`${sightEvent.name}, ${sightEvent.city}`}
                  title={i18n.title[activeStep]}
                />
                {activeStep === 0
                  ? <ErrorView message={i18n.errorMessage}/>
                  : null
                }
                {activeStep === 1
                  ? <CalendarView
                      // markedDates={this.getAvailableDatesAsMarkedDates(activeMonth, availableDates)}
                      onDayPress={(event) => console.log('day pressed', event)}
                      onMonthChange={(event) => console.log('month changed', event)}
                    />
                  : null
                }
                {activeStep === 3
                  ? <EntryPickerView
                      entriesQty={entriesQty}
                      onTicketsQtyChange={
                        ({ id, value }) => handleEntryChange(id, { quantity: value })
                      }
                      entries={getTicketDefinitions(poolId)}
                      totalPrice={totalPrice}
                      totalTicketsQty={totalTicketsQty}
                    />
                  : null
                }
                {activeStep === 3
                  ? <AgreementsView />
                  : null
                }
              </ModalContent>
              <HumongousButton
                disabled={!isNextButtonActive}
                float
                onPress={handleNextButtonClick}
                text={activeStep === 3 ? i18n.buttonLabel.last : i18n.buttonLabel.next}
              />
            </ModalContainer>
        )}}
      </TicketModalController>
    );
  }
}

TicketModal.propTypes = {
  cartItem: PropTypes.shape({}),
  poolDefinitions: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    ticketDefinitions: PropTypes.arrayOf((
      PropTypes.shape({})
    )).isRequired,
    startDate: PropTypes.string.isRequired,
  })).isRequired,
  sightEvent: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

TicketModal.defaultProps = {
  cartItem: null,
  onSubmit: null,
};

export default TicketModal;
