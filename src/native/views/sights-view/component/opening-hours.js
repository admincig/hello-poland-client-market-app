import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Text } from 'native-base';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import i18n from '../i18n/pl';

const variables = {
  palanquinDark: 'PalanquinDark_semibold',
  primaryColor: '#f92c4f',
};

const styles = StyleSheet.create({
  list: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

class SightOpeningHours extends Component {
  state = {
    openingHours: [],
  };

  componentWillMount() {
    this.setOpeningHours(this.props);
  }

  componentWillReceiveProps(nextProps) {
    this.setOpeningHours(nextProps);
  }

  fillMissingDays = (items) => {
    if (items.length === 7) {
      return items;
    }

    // TODO: finish implementation
    return items;
  };

  getDisplayedName = (dayOfWeek) => i18n.days[dayOfWeek];

  getDisplayedTime = (open, close) => {
    if (!open || !close) {
      return i18n.closed;
    }

    return `${open} - ${close}`;
  };

  parseOpeningHours = (items) => {
    const parsedItems = this.fillMissingDays(items);
    const parsedWeekdays = this.parseWeekdays(parsedItems);
    const parsedWeekend = this.parseWeekends(parsedItems);

    return [
      ...parsedWeekdays,
      ...parsedWeekend,
    ];
  };

  parseWeekdays = (items) => {
    return items
      .filter((next, item) => item.day > 0 && item.day < 6)
      .reduce((next, item) => {
        const result = [...next];
        const prevItem = next[next.length - 1];
        let update = false;

        if (prevItem && prevItem.openTime === item.openTime && prevItem.closeTime === item.closeTime) {
          update = true;
        }

        if (update) {
          const day = `${prevItem.day.substr(0, 3)}-${this.getDisplayedName(item.day).substr(0, 3)}`;

          result[next.length - 1] = {
            ...prevItem,
            day,
          };
        } else {
          result.push({
            ...item,
            day: this.getDisplayedName(item.day),
          });
        }

        return result;
      }, []);
  };

  parseWeekends = (items) => {
    return items
      .filter((item) => item.day === 6 || item.day === 7)
      .map((item) => ({
        ...item,
        day: this.getDisplayedName(item.day),
      }));
  };

  setOpeningHours = (props) => {
    const { openingHours } = props;
    const parsedOpeningHours = this.parseOpeningHours(openingHours);

    this.setState({
      openingHours: parsedOpeningHours,
    });
  };

  render() {
    const { openingHours } = this.state;

    if (!openingHours || !openingHours.length) {
      return null;
    }

    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>{i18n.openingHours}</Text>
        </FlatCardItem>
        {openingHours.map((item) => (
            <FlatCardItem
              key={item.day}
              style={[styles.list]}
            >
              <Text style={flatStyles.cardBody}>{item.day}</Text>
              <Text style={flatStyles.cardBody}>
                {this.getDisplayedTime(item.openTime, item.closeTime)}
              </Text>
            </FlatCardItem>
          ))
        }
      </FlatCard>
    );
  };
}

SightOpeningHours.propTypes = {
  openingHours: PropTypes.array,
};

SightOpeningHours.defaultProps = {
  openingHours: [],
};

export default SightOpeningHours;
