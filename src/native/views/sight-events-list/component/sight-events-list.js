import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Container, Content, Text } from 'native-base';
import i18n from '../i18n/pl';

const variables = {
  backgroundColor: '#fcfcfc',
  padding: 24,
  primaryColor: '#f92c4f',
  secondaryColor: '#fff',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fcfcfc',
  },
  content: {
    flexGrow: 1,
    paddingTop: 1.5 * variables.padding,
    paddingHorizontal: variables.padding,
    paddingBottom: 80,
  },
});

class SightEventsList extends Component {
  componentDidMount() {
    this.setHeaderTitle(i18n.title);
  }

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  render() {
    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          <Text>Tu będzie lista wydarzeń...</Text>
        </Content>
      </Container>
    );
  }
}

SightEventsList.propTypes = {
  setTitle: PropTypes.func.isRequired,
};

export default SightEventsList;
