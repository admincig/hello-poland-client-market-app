import React, { Component } from 'react';
// import PropTypes from 'prop-types';
import { Header, Body, Title } from 'native-base';

class LayoutHeader extends Component {
  render() {
    return (
      <Header>
        <Body>
          <Title>Header</Title>
        </Body>
      </Header>
    );
  }
}

// LayoutHeader.propTypes = {
//   sights: PropTypes.arrayOf(PropTypes.object).isRequired,
//   fetchList: PropTypes.func.isRequired,
// };

export default LayoutHeader;
