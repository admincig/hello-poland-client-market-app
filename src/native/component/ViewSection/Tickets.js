import React from 'react';
import PropTypes from 'prop-types';
import { Text } from 'react-native';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../flat-card/flat-card';
import Ticket from './Ticket';
import TicketPool from './TicketPool';

const ViewSectionTickets = ({ ticketPoolDefinitions }) => (
  <FlatCard>
    <FlatCardItem header>
      <Text style={flatStyles.header}>Bilety</Text>
    </FlatCardItem>
    <FlatCardItem>
      {ticketPoolDefinitions && ticketPoolDefinitions.length > 0?
        ticketPoolDefinitions.map((ticketPoolDefinition) => {
          const { id: poolId, name: poolName, ticketDefinitions } = ticketPoolDefinition;
          const poolKey = `${poolId}-${poolName}`;

          return (
            <TicketPool key={poolKey} ticketPoolDefinition={ticketPoolDefinition}>
              {ticketDefinitions && ticketDefinitions.length > 0 ?
                ticketDefinitions.map((ticketDefinition) => {
                  const { id: ticketId, name: ticketName } = ticketDefinition;
                  const ticketKey = `${poolKey}-${ticketId}-${ticketName}`;

                  return <Ticket key={ticketKey} ticketDefinition={ticketDefinition} />;
                })
                :
                <Text>Brak dostępnych biletów</Text>
              }
            </TicketPool>
          );
        })
        :
        <Text>Brak dostępnych biletów</Text>
      }
    </FlatCardItem>
  </FlatCard>
);

ViewSectionTickets.propTypes = {
  ticketPoolDefinitions: PropTypes.arrayOf(PropTypes.shape({})),
};
ViewSectionTickets.defaultProps = {
  ticketPoolDefinitions: [],
};

export default ViewSectionTickets;
