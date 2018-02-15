import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet } from 'react-native';
import { ActionSheet } from 'native-base';
import MoreIcon from '../../../shared/assets/images/more-vertical.png';
import IconButton from '../icon-button';

const styles = StyleSheet.create({
  image: {
    height: 22,
    overflow: 'visible',
    paddingHorizontal: 11,
    paddingVertical: 4,
    resizeMode: 'contain',
    width: 5,
  },
});

class TicketCardActions extends Component {
  handleMenuPress = (actions, callback) => ActionSheet.show(
    {
      options: actions,
      cancelButtonIndex: actions.length - 1,
    },
    buttonIndex => callback(actions[buttonIndex]),
  );

  render() {
    const { actions, onActionPress } = this.props;

    return (
      <IconButton
        iconComponent={Image}
        onPress={() => this.handleMenuPress(actions, onActionPress)}
        source={MoreIcon}
        style={styles.image}
      />
    );
  }
}

TicketCardActions.propTypes = {
  actions: PropTypes.arrayOf(PropTypes.shape({
    text: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
  })).isRequired,
  onActionPress: PropTypes.func.isRequired,
};

export default TicketCardActions;
