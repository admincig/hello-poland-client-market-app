import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router';
import { StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators, compose } from 'redux';
import { Content, Left, List, ListItem, Right, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import Layout from '../../container/layout';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';

const menuItems = [
  {
    component: 'SightsList',
    props: {
      label: 'Atrakcje',
    },
  },
  {
    component: 'SightEventsList',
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
    component: 'AccountView',
    props: {
      label: 'Mój Profil'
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

  handleItemPress = (component) => {
    if (component) {
      const { history, views } = this.props;
      const requestedView = views.filter((view) => view.component === component)[0];

      if (requestedView) {
        history.push(requestedView.path);
      }
    }
  };

  render() {
    return (
      <Content contentContainerStyle={styles.content}>
        <List>
          {
            menuItems.map((item) => {
              const { component, props } = item;

              return (
                <ListItem
                  key={props.label}
                  onPress={() => this.handleItemPress(component)}
                >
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
  views: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

const mapStateToProps = state => ({
  views: configSelectors.getViewsAsArray(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  withRouter,
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    backButton: true,
    footer: true,
    shadow: false,
  }),
)(ExpandedMenuView);
