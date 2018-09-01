import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import theme from '../../services/native-base-theme/variables/platform';

const classes = StyleSheet.create({
  card: {
    backgroundColor: theme.backgroundColor,
    borderRadius: 0,
    borderTopWidth: 0,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    paddingLeft: theme.padding,
    paddingRight: theme.padding,
  },
  icon: {
    marginRight: 10,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 10,
  },
  text: {
    color: theme.secondaryColor,
  },
  textWrapper: {
    flexWrap: 'wrap',
  },
  spacer: {
    height: 43,
  },
  title: {
    color: theme.primaryColor,
    fontFamily: theme.secondaryFont,
    fontSize: 32,
  },
});

const TicketModalDetails = ({
  date, location, title,
}) => {
  const details = [
    { iconName: 'map-pin', label: location },
    { iconName: 'calendar', label: date },
  ];

  return (
    <Card style={classes.card}>
      <Text style={classes.title}>{title}</Text>
      {details.length
        ? details.map(({ iconName, label }) => {
            if (!label || label.length === 0) {
              return <View key={label} style={classes.spacer}/>;
            }

            return (
              <View key={label} style={classes.row}>
                <Icon
                  color='#3e3e3e'
                  name={iconName}
                  size={32}
                  style={classes.icon}
                />
                <View style={classes.textWrapper}>
                  <Text style={classes.text}>{label}</Text>
                </View>
              </View>
            )
          })
        : null
      }
    </Card>
  );
};

TicketModalDetails.propTypes = {
  date: PropTypes.string,
  location: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};
