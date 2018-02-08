import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import Agreement from '../agreement';
import Hyperlink from '../hyperlink';
import SystemMessage from '../error-message';

const styles = StyleSheet.create({
  container: {
    margin: 8,
  },
  spacer: {
    borderColor: '#d6d6d6',
    borderStyle: 'dashed',
    borderWidth: 1,
    marginBottom: 15,
  },
});

class TicketAgreements extends Component {
  getAgreementBody = (text, link) => {
    if (link == null) {
      return text;
    }

    const parts = text.split(' ');
    const linkIndex = parts.indexOf('{link}');

    const prefix = [...parts.slice(0, linkIndex)].join(' ');
    const suffix = [...parts.slice(linkIndex + 1, parts.length)].join(' ');

    return (
      <Text>
        <Text>{prefix}</Text>
        {link}
        <Text>{suffix}</Text>
      </Text>
    );
  };

  getHyperlink = (text, url) => {
    if (!url || url.length === 0) {
      return null;
    }

    return <Hyperlink url={url} >{` ${text} `}</Hyperlink>;
  };

  handleCheckboxPress = (key, value) => {
    const { onChange } = this.props;

    if (onChange) {
      onChange(key, value);
    }
  };

  render() {
    const { items } = this.props;

    return (
      <View>
        <View style={styles.spacer} />
        <View style={styles.container} >
          {
            items.map((item, index) => {
              const { linkText, linkUrl, text } = item;
              const Hyperlink = this.getHyperlink(linkText, linkUrl);
              const agreementBody = this.getAgreementBody(text, Hyperlink);

              return (
                <Agreement
                  key={index}
                  onPress={(event, isChecked) => this.handleCheckboxPress(index, isChecked)}
                >
                  <Text>{agreementBody}</Text>
                </Agreement>
              );
            })
          }
        </View>
      </View>
    );
  }
}

TicketAgreements.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    linkText: PropTypes.string,
    linkUrl: PropTypes.string,
    text: PropTypes.string.isRequired,
  })).isRequired,
  onChange: PropTypes.func,
};

TicketAgreements.defaultProps = {
  onChange: () => {},
};

export default TicketAgreements;
