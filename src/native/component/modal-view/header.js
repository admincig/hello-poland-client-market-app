import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Body, Header, Left, Right, Title } from 'native-base';
import IconButton from '../../component/icon-button';

import { parseStyles } from './utils';

const styles = StyleSheet.create({
  borderless: {
    borderBottomWidth: 0,
  },
});

// TODO: Add theme support
// TODO: Fix  StatusBar color on Android
class ModalHeader extends Component {
  handleClosePress = () => {
    const { onClosePress } = this.props;

    if (onClosePress){
      onClosePress();
    }
  };

  render() {
    const {
      leftComponent: LeftComponent,
      noBorder,
      onClosePress,
      rightComponent: RightComponent,
      style,
      title,
      ...rest,
    } = this.props;

    return (
      <Header
        style={[
          noBorder ? styles.borderless : null,
          ...parseStyles(style),
        ]}
        {...rest}
      >
        {LeftComponent ?
          <Left>
            {LeftComponent}
          </Left>
          :
          null
        }
        <Body>
          <Title style={{
            color: '#000',
          }}>
            {title}
          </Title>
        </Body>
        <Right>
          {RightComponent}
          {onClosePress &&
            <IconButton
              color='#000'
              onPress={() => this.handleClosePress()}
              name='x'
              size={22}
            />
          }
        </Right>
      </Header>
    );
  }
}

ModalHeader.propTypes = {
  leftComponent: PropTypes.shape({}),
  noBorder: PropTypes.bool,
  onClosePress: PropTypes.func,
  rightComponent: PropTypes.shape({}),
  style: PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.number,
    PropTypes.object,
  ]),
  title: PropTypes.string,
};

PropTypes.default = {
  noBorder: false,
  style: [],
};

export default ModalHeader;
