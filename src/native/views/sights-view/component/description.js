import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import i18n from '../i18n/pl';

const variables = {
  palanquinDark: 'PalanquinDark_semibold',
  primaryColor: '#f92c4f',
};

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-end',
  },
  more: {
    color: variables.primaryColor,
  },
});

class SightDescription extends Component {
  state = {
    isCollapsed: true,
  };

  maxDescriptionLength = 255;

  formatDescription = (description, isCollapsed) => {
    if (isCollapsed && description.length > this.maxDescriptionLength) {
      return `${description.substr(0, 255)}...`;
    }

    return description;
  };

  getButtonIcon = (isCollapsed) => isCollapsed ? 'chevron-down' : 'chevron-up';

  getButtonMessage = (isCllapsed) => isCllapsed ? i18n.showMore : i18n.showLess;

  toggleCollapsed = (isCollapsed) => {
    this.setState({
      isCollapsed: !isCollapsed,
    });
  };

  render() {
    const { description } = this.props;
    const { isCollapsed } = this.state;

    if (!description || !description.length) {
      return null;
    }

    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>{i18n.description}</Text>
        </FlatCardItem>
        <FlatCardItem>
          <Text style={flatStyles.cardBody}>
            {this.formatDescription(description, isCollapsed)}
          </Text>
          {description.length > this.maxDescriptionLength ?
            <Button
              onPress={() => this.toggleCollapsed(isCollapsed)}
              style={styles.button}
              transparent
            >
              <Icon
                color={variables.primaryColor}
                name={this.getButtonIcon(isCollapsed)}
                size={22}
              />
              <Text style={styles.more}>
                {this.getButtonMessage(isCollapsed)}
              </Text>
            </Button>
            :
            null
          }
        </FlatCardItem>
      </FlatCard>
    );
  };
}

SightDescription.propTypes = {
  description: PropTypes.string,
};

SightDescription.defaultProps = {
  description: '',
};

export default SightDescription;
