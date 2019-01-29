import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, CardItem, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import theme from '../../services/native-base-theme/variables/platform';
import IconButton from '../icon-button';
import { format as formatPrice } from '../../utils/price';

const classes = StyleSheet.create({
  border: {
    borderColor: '#d6d6d6',
    borderStyle: 'dashed',
    borderWidth: 1,
    height: '100%',
  },
  buttons: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingLeft: 8,
  },
  card: {
    marginTop: 24 + 6,
    marginRight: 24,
    marginLeft: 24,
  },
  details: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingLeft: 8,
  },
  icon: {
    marginRight: 4,
  },
  availability: {
    color: theme.secondaryColor,
    fontSize: 12,
    fontWeight: '500',
  },
  availabilityContainer: {
    alignItems: 'flex-end',
    flexDirection: 'row',
  },
  name: {
    color: theme.secondaryColor,
    fontWeight: '500',
  },
  price: {
    color: '#686868',
    fontSize: 15,
  },
  quantity: {
    color: theme.secondaryColor,
    fontFamily: theme.fontPalanquinSemibold,
    fontSize: 32,
    paddingBottom: 10,
    textAlign: 'center',
    width: 42,
  },
});

const EntryPicker = ({
  entry, onAddButtonClick, onRemoveButtonClick, maxValue, ticketAvailability, value
}) => {
  const { availableTicketsNumber, name, price } = entry;
  const formattedPrice = formatPrice({ currency: 'PLN', value: price });
  let addButtonDisabled = value === availableTicketsNumber;

  if (maxValue >= 0) {
    addButtonDisabled = maxValue === 0;
  }

  return (
    <Card key={entry.id} style={classes.card}>
      <CardItem cardBody>
        <View style={classes.details}>
          <Text style={classes.name}>{name}</Text>
          <Text style={classes.price}>{formattedPrice}</Text>
          {ticketAvailability && ticketAvailability.length
            ? (
              <View style={classes.availabilityContainer}>
                <Icon color='#3e3e3e' name="tag" size={12} style={classes.icon} />
                <Text style={classes.availability}>{ticketAvailability}</Text>
              </View>
            )
            : null
          }
        </View>
        <View style={classes.border} />
        <View style={classes.buttons}>
          <IconButton
            disabled={value === 0}
            color={theme.brandPrimary}
            name='minus-circle'
            onPress={onRemoveButtonClick}
            size={28}
            style={classes.icon}
          />
          <Text style={classes.quantity} >{value}</Text>
          <IconButton
            color={theme.brandPrimary}
            disabled={addButtonDisabled}
            name='plus-circle'
            onPress={onAddButtonClick}
            size={28}
            style={classes.icon}
          />
        </View>
      </CardItem>
    </Card>
  );
};

EntryPicker.propTypes = {
  entry: PropTypes.shape({
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
  onAddButtonClick: PropTypes.func.isRequired,
  onRemoveButtonClick: PropTypes.func.isRequired,
  ticketAvailability: PropTypes.string,
  value: PropTypes.number.isRequired,
};

EntryPicker.defaultProps = {
  ticketAvailability: '',
  value: 0,
};

export default EntryPicker;
