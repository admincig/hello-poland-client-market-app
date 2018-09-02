import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, CardItem, Text } from 'native-base';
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
    marginRight: 8,
    marginLeft: 8,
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
  entry, onAddButtonClick, onRemoveButtonClick, value
}) => (
  <Card
    key={entry.id}
    style={classes.card}
  >
    <CardItem cardBody>
      <View style={classes.details}>
        <Text style={classes.name}>{entry.name}</Text>
        <Text style={classes.price}>
          {`${formatPrice({ currency: 'PLN', value: entry.price })}`}
        </Text>
      </View>
      <View style={classes.border} />
      <View style={classes.buttons}>
        <IconButton
          color={theme.brandPrimary}
          name='minus-circle'
          onPress={onRemoveButtonClick}
          size={28}
          style={classes.icon}
        />
        <Text style={classes.quantity} >{value}</Text>
        <IconButton
          color={theme.brandPrimary}
          name='plus-circle'
          onPress={onAddButtonClick}
          size={28}
          style={classes.icon}
        />
      </View>
    </CardItem>
  </Card>
);

EntryPicker.propTypes = {
  entry: PropTypes.shape({
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
  onAddButtonClick: PropTypes.func.isRequired,
  onRemoveButtonClick: PropTypes.func.isRequired,
  value: PropTypes.number.isRequired,
};

EntryPicker.defaultProps = {
  value: 0,
};

export default EntryPicker;
