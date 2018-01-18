import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, CardItem, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import { getDateFromEntries } from '../../../../shared/utils/date';
import { priceToString } from '../../../../shared/utils/price'

const variables = {
  backgroundColor: '#fff',
  padding: 24,
  primaryColor: '#f92c4f',
  secondaryColor: '#686868',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  header: {
    fontWeight: '500',
  },
  icon: {
    marginRight: 10,
  },
  list: {
    flex: 1,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  text: {
    color: variables.secondaryColor,
  },
  padded: {
    paddingTop: 5,
    paddingBottom: 5,
  },
  tickets: {
    alignItems: 'flex-start',
  },
});

class TicketCard extends Component {

  render() {
    const { ticket: { city, entries, name } } = this.props;

    return (
      <Card>
        <CardItem header>
          <Text style={styles.header}>{`${name}, ${city}`}</Text>
        </CardItem>
        <CardItem>
          <Icon
            color='#3e3e3e'
            name='calendar'
            size={32}
            style={styles.icon}
          />
          <Text style={styles.text}>{getDateFromEntries(entries)}</Text>
        </CardItem>
        <CardItem style={styles.tickets}>
          <Icon
            color='#3e3e3e'
            name='tablet'
            size={32}
            style={styles.icon}
          />
          <View style={styles.list} >
            {
              entries.map((entry) => (
                <View
                  key={entry.id}
                  style={[
                    styles.row,
                  ]}
                >
                  <Text
                    style={[
                      styles.text,
                      styles.padded,
                      {backgroundColor: 'khaki'}
                    ]}
                  >
                    {entry.name}
                  </Text>
                  <View
                    style={[
                      styles.row,
                      {backgroundColor: 'pink'}
                    ]}
                  >
                    <Text
                      style={[
                        styles.text,
                        styles.padded,
                      ]}
                    >
                      {`${priceToString(entry.price)} zł x `}
                    </Text>
                    {/*<Text*/}
                      {/*style={[*/}
                        {/*styles.text,*/}
                        {/*styles.padded,*/}
                      {/*]}*/}
                    {/*>*/}
                      {/*{`x`}*/}
                    {/*</Text>*/}
                    <Text
                      style={[
                        styles.text,
                        styles.padded,
                      ]}
                    >
                      {entry.quantity}
                    </Text>
                  </View>
                </View>
              ))
            }
          </View>
        </CardItem>
      </Card>
    );
  }
}

TicketCard.propTypes = {
  ticket: PropTypes.shape({
    city: PropTypes.string,
    entries: PropTypes.arrayOf(PropTypes.shape({})),
    id: PropTypes.number,
    name: PropTypes.string,
  }).isRequired,
};

export default TicketCard;
