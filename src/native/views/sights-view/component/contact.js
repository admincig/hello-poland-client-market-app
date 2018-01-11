import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Text } from 'native-base';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import i18n from '../i18n/pl';

class SightContact extends Component {
  render() {
    const { contact } = this.props;

    if (!Object.keys(contact).length) {
      // return null;
    }

    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>{i18n.contact}</Text>
        </FlatCardItem>
        <FlatCardItem>
          <Text style={flatStyles.cardBody}>{`${i18n.phone} ???`}</Text>
          <Text style={flatStyles.cardBody}>{`${i18n.email} ???`}</Text>
        </FlatCardItem>
      </FlatCard>
    );
  };
}

SightContact.propTypes = {
  contact: PropTypes.shape({}),
};

SightContact.defaultProps = {
  contact: {},
};

export default SightContact;
