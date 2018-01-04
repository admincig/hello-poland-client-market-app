import React, { Component } from 'react';
// import PropTypes from 'prop-types';
import { Footer, Body, Text } from 'native-base';

class LayoutFooter extends Component {
  render() {
    return (
      <Footer>
        <Body>
          <Text>Footer</Text>
        </Body>
      </Footer>
    );
  }
}

// LayoutHeader.propTypes = {
//   sights: PropTypes.arrayOf(PropTypes.object).isRequired,
//   fetchList: PropTypes.func.isRequired,
// };

export default LayoutFooter;
