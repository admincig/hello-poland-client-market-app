import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import IconButton from './icon-button';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'relative',
  },
  button: {
    paddingHorizontal: 0,
  },
});

class CardSwipe extends Component {
  state = {
    selectedItem: 0,
  };

  setSelectedItem = (selectedItem) => this.setState({ selectedItem });

  handleItemToggle = (index, sourceSize) => {
    const { onChange } = this.props;
    let selectedItem = index;

    if (index < 0) {
      selectedItem = sourceSize - 1;
    } else if (index >= sourceSize) {
      selectedItem = 0;
    }

    this.setSelectedItem(selectedItem);
    onChange(selectedItem);
  };

  render() {
    const { dataSource, renderItem, renderEmpty } = this.props;
    const { selectedItem } = this.state;

    if (!dataSource || dataSource.length === 0) {
      return renderEmpty();
    }

    const sourceSize = dataSource.length;

    return (
      <View style={styles.container}>
        <IconButton
          name='chevron-left'
          onPress={() => this.handleItemToggle(selectedItem - 1, sourceSize)}
          size={32}
          style={styles.button}
        />
        {renderItem(dataSource[selectedItem])}
        <IconButton
          name='chevron-right'
          onPress={() => this.handleItemToggle(selectedItem + 1, sourceSize)}
          size={32}
          style={styles.button}
        />
      </View>
    );
  }
}

CardSwipe.propTypes = {
  dataSource: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  onChange: PropTypes.func,
  renderItem: PropTypes.func.isRequired,
  renderEmpty: PropTypes.func,
};

CardSwipe.defaultProps = {
  onChange: () => {},
  renderEmpty: () => null,
};

export default CardSwipe;
