import React, { Fragment } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import format from 'date-fns/format';
import theme from '../../services/native-base-theme/variables/platform';
import BackButton from '../../container/back-button/back-button';
import { ModalContainer, ModalContent, ModalHeader } from '../modal-view/index';
import HumongousButton from '../humongous-button';
import TicketModalStoreConnector from '@hello-poland/commons/TicketModalController/TicketModalStoreConnector';
import AgreementsView from './AgreementsView';
import CalendarView from './CalendarView';
import DetailsView from './DetailsView';
import EntryPickerView from './EntryPickerView';
import ErrorView from './ErrorView';
import LoaderView from './LoaderView';
import TicketPoolsView from './TicketPoolsView';
import i18n from './i18n/pl';
import FALLBACK_TYPES from './fallbackTypes';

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

function getDisplayedDate(date, poolId, wholeDay) {
  if (!date) {
    return null;
  }

  let dateFormat = 'DD.MM.YYYY';

  if (Number.isInteger(poolId) && !wholeDay) {
    dateFormat = `${dateFormat} HH:mm`;
  }

  return format(date, dateFormat);
}

const getTicketAvailabilityText = (totalTicketsNumber, selectedTicketsNumber, options = {}) => {
  const t = options.i18n || {};
  const { unlimited, unavailable, available } = t;
  const availableTicketsNumber = totalTicketsNumber - selectedTicketsNumber;
  let availability = unlimited;

  if (totalTicketsNumber === 0) {
    availability = unavailable;
  } else if (totalTicketsNumber > 0) {
    availability = available.replace('{{availableTicketsNumber}}', availableTicketsNumber);
  }

  return availability;
};

const TicketModal = ({
  cartItemId, onClose, onSubmit, sightEventId, visible, ...props,
}) => (
  <ModalContainer
    style={classes.container}
    visible={visible}
    {...props}
    onRequestClose={onClose}
  >
    <TicketModalStoreConnector
      cartItemId={cartItemId}
      fallback={({ type }) => {
        if (type === FALLBACK_TYPES.LOADING) {
          return <LoaderView onClose={onClose} />;
        }

        return <ErrorView message={i18n.errorMessage} onClose={onClose} />;
      }}
      onSubmit={onSubmit}
      open={visible}
      sightEventId={sightEventId}
    >
      {({
          activeStep, availableTickets, availablePoolTicketsQty, checkedAgreements, date,
          isNextButtonActive, isPrevButtonActive, sightEvent, ticketDefinitions, totalPrice,
          totalTicketsQty, poolId, getEntriesByPropName, getTicketPoolById, getTicketDefinitions,
          handleAgreementChange, handleDateChange, handleEntryChange, handleNextButtonClick,
          handlePrevButtonClick, handlePoolChange,
        }) => {
        const entriesQty = getEntriesByPropName('quantity');
        const { ticketPoolDefinitions } = sightEvent;
        const { city } = sightEvent.location || {};
        const { ticketPools: availableTicketPools } = availableTickets || {};
        let location = sightEvent.name || '';
        let selectedEntriesQty = 0;
        let wholeDay = false;

        if (city) {
          location = `${location}, ${city}`;
        }

        if (activeStep === 3) {
          selectedEntriesQty = Object.values(entriesQty).reduce((a, b) => a + b, 0);
        }

        if (Array.isArray(availableTicketPools) && Number.isInteger(poolId)) {
          const selectedPool = getTicketPoolById(availableTicketPools, poolId);
          const { wholeDay: isWholeDay } = selectedPool; // linter

          wholeDay = isWholeDay;
        }

        return (
          <Fragment>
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
                date={getDisplayedDate(date, poolId, wholeDay)}
                location={location}
                title={i18n.title[activeStep]}
                ticketAvailability={activeStep === 3 && availablePoolTicketsQty >= 0
                  ? getTicketAvailabilityText(availablePoolTicketsQty, selectedEntriesQty, { i18n: i18n.ticketAvailability })
                  : ''
                }
              />
              {activeStep === 1
                ? <CalendarView
                    date={date}
                    onDayPress={handleDateChange}
                    poolDefinitions={ticketPoolDefinitions}
                  />
                : null
              }
              {activeStep === 2
                ? <TicketPoolsView
                    availableTickets={availableTickets.ticketPools || []}
                    onPoolSelect={handlePoolChange}
                    selectedPoolId={poolId}
                  />
                : null
              }
              {activeStep === 3
                ? <EntryPickerView
                    entriesQty={entriesQty}
                    onTicketsQtyChange={
                      ({ id, value }) => handleEntryChange(id, { quantity: value })
                    }
                    entries={ticketDefinitions}
                    maxValue={availablePoolTicketsQty - selectedEntriesQty}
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
          </Fragment>
      )}}
    </TicketModalStoreConnector>
  </ModalContainer>
);

TicketModal.propTypes = {
  cartItemId: PropTypes.number,
  sightEventId: PropTypes.number.isRequired,
  onClose: PropTypes.func,
  onSubmit: PropTypes.func,
};

TicketModal.defaultProps = {
  cartItemId: null,
  onClose: null,
  onSubmit: null,
};

export default TicketModal;
