import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { withRouter } from 'react-router-native';
import Icon from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  map: {
    height: 60,
    width: 50,
  },
});

class BackButton extends Component {
  handlePress = () => {
    const { history } = this.props;

    history.goBack();
  };

  render() {
    return (
      <Icon
        color='#000'
        onPress={() => this.handlePress()}
        name='arrow-left'
        size={22}
      />
    );
  };
}

BackButton.propTypes = {
};

BackButton.defaultProps = {
};

export default withRouter(BackButton);
