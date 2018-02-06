import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import _isNumber from "lodash/isNumber";

const variables = {
  avatarSize: 110,
};

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: variables.avatarSize / 2,
    elevation: 20,
    height: variables.avatarSize,
    justifyContent: 'center',
    marginVertical: 30,
    shadowColor: 'rgba(0, 0, 0, 0.2)',
    shadowOffset: {
      height: 9,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 17,
    width: variables.avatarSize,
  },
  image: {
    borderRadius: variables.avatarSize / 2,
    height: variables.avatarSize,
    width: variables.avatarSize,
  },
  pleaseLogin: {
    color: '#757575',
    fontFamily: 'OpenSans',
    fontSize: 15,
    lineHeight: 25,
    textAlign: 'center',
  },
  label: {
    color: "#3e3e3e",
    fontFamily: 'PalanquinDark_semibold',
    fontSize: 18,
    lineHeight: 22,
    textAlign: 'center',
  },
});

const UserInfo = ({ label, icon, image, style }) => {
  const viewStyle = !style || _isNumber(style) ? [style] : style;

  return (
    <View>
      <View
        style={[
          styles.avatar,
          ...viewStyle,
        ]}
      >
        {image == null || image.length === 0 ?
          <Icon
            color='#3e3e3e'
            name={icon == null || icon.length === 0 ? 'user' : icon}
            size={58}
          />
          :
          <Image
            source={{uri: image}}
            style={styles.image}
          />
        }
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

UserInfo.propTypes = {
  label: PropTypes.string.isRequired,
  icon: PropTypes.string,
  image: PropTypes.string,
  style: PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.number,
    PropTypes.object,
  ]),
};

UserInfo.defaultProps = {
  icon: '',
  image: '',
};

export default UserInfo;
