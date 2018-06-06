import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router';
import { StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators, compose } from 'redux';
import { Content, Left, List, ListItem, Right, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import Layout from '../../container/layout';
import { actions as headerActions } from '../../container/header/redux/header';

const menuItems = [
  {
    props: {
      label: 'Atrakcje'
    },
  },
  {
    props: {
      label: 'Wydarzenia'
    },
  },
  {
    props: {
      label: 'Inspiracje'
    },
  },
  {
    props: {
      label: 'Stwórz swój pakiet'
    },
  },
  {
    props: {
      label: 'Ustawienia'
    },
  },
];

const styles = StyleSheet.create({
  content: {
    // justifyContent: 'flex-end',
    flexGrow: 1,
  },
});

class ExpandedMenuView extends Component {
  componentDidMount() {
    const { history, setTitle } = this.props;
    const { index, length, goBack } = history;

    if (length - index !== 1) {
      goBack();
    } else {
      setTitle('Menu');
    }
  }

  render() {
    return (
      <Content contentContainerStyle={styles.content}>
        <List>
          {
            menuItems.map((item) => {
              const { props } = item;

              return (
                <ListItem key={props.label}>
                  <Left>
                    <Text>{props.label}</Text>
                  </Left>
                  <Right>
                    <Icon
                      name='chevron-right'
                      size={24}
                    />
                  </Right>
                </ListItem>
              )
            })
          }
        </List>
      </Content>
    );
  }
}

ExpandedMenuView.propTypes = {
  setTitle: PropTypes.func.isRequired,
};

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  withRouter,
  connect(
    null,
    mapDispatchToProps,
  ),
  Layout({
    backButton: true,
    footer: true,
    shadow: false,
  }),
)(ExpandedMenuView);
