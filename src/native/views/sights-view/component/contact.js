import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  icon: {
    marginRight: 15,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});

class SightContact extends Component {
  renderRow = (iconName, text) => (
    <View style={styles.row}>
      <Icon
        color='#686868'
        name={iconName}
        size={16}
        style={styles.icon}
      />
      <Text style={flatStyles.cardBody}>{text}</Text>
    </View>
  );

  render() {
    const { contact } = this.props;

    if (!Object.keys(contact).length) {
      return null;
    }

    return (
      <FlatCard border={false}>
        <FlatCardItem header>
          <Text style={flatStyles.header}>{i18n.contact}</Text>
        </FlatCardItem>
        <FlatCardItem>
          {this.renderRow('phone', contact.phone)}
          {this.renderRow('mail', contact.email)}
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
