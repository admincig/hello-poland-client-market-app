import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import Counter from '@hello-poland/commons/Counter';
import theme from '../../services/native-base-theme/variables/platform';
import { format as formatPrice } from '../../utils/price';
import EntryPicker from './EntryPicker';
import i18n from './i18n/pl';
import ValidationMessage from "../validation-message";

const classes = StyleSheet.create({
  card: {
    marginTop: 24 + 6,
    marginRight: 24,
    marginLeft: 24,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  total: {
    color: theme.secondaryColor,
    fontFamily: theme.fontPalanquinSemibold,
    fontSize: 32,
  },
});

const EntryPickerView = ({
  onTicketsQtyChange, entries, entriesQty, totalPrice, totalTicketsQty,
}) => (
  <View>
    {entries.map(entry => (
      <Counter
        value={entriesQty[entry.id]}
        onChange={onTicketsQtyChange}
        key={entry.id}
        id={entry.id}
      >
        {({ value, increase, decrease }) => (
          <EntryPicker
            entry={entry}
            onAddButtonClick={increase}
            onRemoveButtonClick={decrease}
            value={value}
          />
        )}
      </Counter>
    ))}
    {totalTicketsQty === 0
      ? <ValidationMessage
          error
          text={i18n.selectTicket}
          style={{ paddingHorizontal: 24 }}
        />
      : <View style={{ height: 17 }} />
    }
    <View
      style={[
        classes.card,
        classes.summary,
      ]}
    >
      <Text style={classes.total}>{i18n.totalPrice}</Text>
      <Text style={classes.total}>
        {`${formatPrice({ currency: 'PLN', value: totalPrice})}`}
      </Text>
    </View>
  </View>
);

EntryPickerView.propTypes = {
  onTicketsQtyChange: PropTypes.func.isRequired,
  entries: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  })).isRequired,
  entriesQty: PropTypes.shape({}).isRequired,
  totalPrice: PropTypes.number,
  totalTicketsQty: PropTypes.number,
};

EntryPickerView.defaultProps = {
  totalPrice: 0,
};

export default EntryPickerView;
