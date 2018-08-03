import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';

const variables = {
  backgroundColor: '#fff',
  padding: 24,
  primaryColor: '#f92c4f',
  secondaryColor: '#686868',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: variables.backgroundColor,
    borderRadius: 0,
    borderTopWidth: 0,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    paddingLeft: variables.padding,
    paddingRight: variables.padding,
  },
  icon: {
    marginRight: 10,
  },
  row: {
    // backgroundColor: 'red',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 10,
  },
  text: {
    color: variables.secondaryColor,
  },
  textWrapper: {
    flexWrap: 'wrap',
  },
  spacer: {
    height: 43,
  },
  title: {
    color: variables.primaryColor,
    fontFamily: variables.secondaryFont,
    fontSize: 32,
  },
});

class Details extends Component {
  render() {
    const { date, location, title } = this.props;

    const items = [
      { iconName: 'map-pin', label: location },
      { iconName: 'calendar', label: date },
    ];

    return (
      <Card style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        {items.length ?
          items.map(({ iconName, label }) => {
            const key = label;

            if (!label) {
              return <View key={key} style={styles.spacer}/>;
            }

            return (
              <View key={key} style={styles.row}>
                <Icon
                  color='#3e3e3e'
                  name={iconName}
                  size={32}
                  style={styles.icon}
                />
                <View style={styles.textWrapper}>
                  <Text style={styles.text}>{label}</Text>
                </View>
              </View>
            )
          })
          :
          null
        }
      </Card>
    );
  }
}

Details.propTypes = {
  date: PropTypes.string,
  location: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

Details.defaultProps = {
  date: '',
};

export default Details;
