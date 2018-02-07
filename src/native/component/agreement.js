import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Platform, StyleSheet } from 'react-native';
import { Body, Button, CheckBox} from 'native-base';

const isAndroid = Platform.OS === 'android';

const styles = StyleSheet.create({
  body: {
    alignItems: 'flex-start',
    alignSelf: 'flex-start',
    marginLeft: 25,
  },
  checkbox: {
    alignSelf: 'flex-start',
    paddingTop: isAndroid ? 3 : 0,
  },
  container: {
    flexDirection: 'row',
  }
});

class Agreement extends Component {
  state = {
    isChecked: false,
  };

  componentWillMount() {
    const { checked } = this.props;

    if (!checked) {
      this.setState({
        isChecked: checked,
      });
    }
  }

  handlePress = (event, { isChecked, callback } = rest) => {
    this.setState({
      isChecked: !isChecked,
    });

    if (callback) {
      callback(event, !isChecked);
    }
  };

  render() {
    const { children, color, onPress, ...rest} = this.props;
    const { isChecked } = this.state;

    return (
      <Button
        onPress={(event) => this.handlePress(event, { isChecked, callback: onPress })}
        style={styles.container}
        transparent
        {...rest}
      >
        <CheckBox
          checked={isChecked}
          color={color}
          onPress={(event) => this.handlePress(event, { isChecked, callback: onPress })}
          style={styles.checkbox}
        />
        <Body style={styles.body}>
          {children}
        </Body>
      </Button>
    );
  }
}

Agreement.propTypes = {
  checked: PropTypes.bool,
  color: PropTypes.string,
  onPress: PropTypes.func,
};

Agreement.defaultProps = {
  checked: false,
  color: '#f92c4f',
  onPress: () => {},
};

export default Agreement;
