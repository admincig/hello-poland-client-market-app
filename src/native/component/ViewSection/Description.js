import React, {Component} from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Button, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../flat-card/flat-card';
import theme from '../../services/native-base-theme/variables/platform';
import i18n from './i18n/description.pl';

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-end',
  },
  more: {
    color: theme.brandPrimary,
  },
});

class Description extends Component {
  constructor(props) {
    super(props);

    const { full } = props;

    this.state = {
      isCollapsed: !full,
    };

    this.maxDescriptionLength = 255;
  }

  formatDescription = (description, isCollapsed) => {
    if (isCollapsed && description.length > this.maxDescriptionLength) {
      return `${description.substr(0, this.maxDescriptionLength)}...`;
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
    const { description, full, title } = this.props;
    const { isCollapsed } = this.state;

    if (!description || !description.length) {
      return null;
    }

    return (
      <FlatCard border={false}>
        {title && title.length
          ? <FlatCardItem header>
              <Text style={flatStyles.header}>{title}</Text>
            </FlatCardItem>
          : null
        }
        <FlatCardItem>
          <Text style={flatStyles.cardBody}>
            {this.formatDescription(description, isCollapsed)}
          </Text>
          {!full && description.length > this.maxDescriptionLength
            ? <Button
                onPress={() => this.toggleCollapsed(isCollapsed)}
                style={styles.button}
                transparent
              >
                <Icon
                  color={theme.brandPrimary}
                  name={this.getButtonIcon(isCollapsed)}
                  size={22}
                />
                <Text style={styles.more}>
                  {this.getButtonMessage(isCollapsed)}
                </Text>
              </Button>
            : null
          }
        </FlatCardItem>
      </FlatCard>
    );
  };
}

Description.propTypes = {
  description: PropTypes.string,
  full: PropTypes.bool,
  title: PropTypes.string,
};

Description.defaultProps = {
  description: '',
  full: false,
  title: '',
};

export default Description;
