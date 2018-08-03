import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View} from 'react-native';
import { Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../flat-card/flat-card';

const styles = StyleSheet.create({
  icon: {
    marginRight: 15,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});

class ViewSectionContactInformation extends React.Component {
  shouldComponentRender = (props) => {
    return Array.isArray(props) && props.length > 0;
  };

  render() {
    if (!this.shouldComponentRender(this.props.fields)) {
      return null;
    }

    const { fields } = this.props;

    return (
      <FlatCard border={false}>
        <FlatCardItem header>
          <Text style={flatStyles.header}>Kontakt</Text>
        </FlatCardItem>
        <FlatCardItem>
          {fields.map(({ iconName, label }) => (
            <View key={label} style={styles.row}>
              <Icon
                color='#686868'
                name={iconName}
                size={16}
                style={styles.icon}
              />
              <Text style={flatStyles.cardBody}>{label}</Text>
            </View>
          ))}
        </FlatCardItem>
      </FlatCard>
    );
  }
}

ViewSectionContactInformation.propTypes = {
  fields: PropTypes.arrayOf(PropTypes.shape({
    iconName: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
  })).isRequired,
};

export default ViewSectionContactInformation;
