import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router';
import { StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators, compose } from 'redux';
import { Content, Left, List, ListItem, Right, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import theme from '../../services/native-base-theme/variables/platform';
import Layout from '../../container/layout';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';

const menuItems = [
  {
    component: 'InspirationsList',
    props: {
      label: 'Inspiracje'
    },
  },
  {
    component: 'SightEventsList',
    props: {
      label: 'Oferty'
    },
  },
  {
    component: 'SightsList',
    props: {
      label: 'Atrakcje',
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
    component: 'TicketsList',
    props: {
      label: 'Moje Bilety'
    },
  },
  {
    props: {
      label: 'Ustawienia'
    },
  },
  {
    component: 'AboutView',
    props: {
      label: 'Dane kontaktowe'
    },
  },
];

const classes = StyleSheet.create({
  content: {
    // justifyContent: 'flex-end',
    flexGrow: 1,
  },
  disabled: {
    color: theme.btnDisabledBg,
  }
});

class ExpandedMenuView extends Component {
  componentDidMount() {
    const { setTitle } = this.props;

    setTitle('Menu');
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
      <Content contentContainerStyle={classes.content}>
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
                    <Text style={component ? null : classes.disabled}>{props.label}</Text>
                  </Left>
                  <Right>
                    <Icon
                      color={component ? null : theme.btnDisabledBg}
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
