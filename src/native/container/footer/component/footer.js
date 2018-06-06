import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Platform, StyleSheet } from 'react-native';
import { Footer, FooterTab } from 'native-base';
import NavButton from './nav-button';
import NavLink from './nav-link';
import i18n from '../locale/pl.json'
import TicketNavLink from '../../../../shared/assets/images/ticket-navlink.png';

const isAndroid = Platform.OS === 'android';

const variables = {
  padding: 12,
  primaryColor: '#f92c4f',
  borderRadius: 8,
  palanquinDark: 'PalanquinDark_semibold',
  secondaryColor: '#f50e67',
  tertiaryColor: 'rgba(255, 255, 255, 0.2)',
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderWidth: 0,
  },
  element: {
    marginTop: isAndroid ? 22 : 0
  },
  icon: {
    marginLeft: 12,
    shadowOpacity: 0,
  },
});

class LayoutFooter extends Component {
  state = {
    menuItems: [
      {
        component: 'SightsList',
        props: {
          icon: 'home',
          label: i18n.sightsList,
        },
      },
      {
        component: 'TicketsList',
        props: {
          src: TicketNavLink,
          label: i18n.ticketsList,
        },
      },
      {
        component: 'ExpandedMenuView',
        props: {
          icon: 'more-horizontal',
          label: i18n.moreItems,
        },
      },
      {
        component: 'AccountView',
        altProps: {
          icon: 'log-in',
          label: i18n.loginView,
        },
        props: {
          icon: 'user',
          label: i18n.profileView,
        },
      },
    ],
  };

  componentWillMount() {
    const menuItems = this.prepareMenuItems();

    this.setState({
      menuItems,
    });
  }

  prepareMenuItems = () => {
    const { isAuthenticated, views } = this.props;
    const { menuItems } = this.state;

    return menuItems.map((item) => {
      const view = views.find((view) => view.component === item.component);

      if (item.component === 'AccountView') {
        item.isAlt = !isAuthenticated;
      }

      return {
        ...item,
        view: view || {},
      };
    });
  };

  render() {
    const { menuItems } = this.state;

    return (
      <Footer style={styles.container}>
        <FooterTab style={styles.container}>
          {
            menuItems.map(item => {
              let { path } = item.view;
              const props = item.isAlt ? item.altProps : item.props;
              const key = item.component || props.label;

              if (!item.component) {
                return (
                  <NavButton
                    key={key}
                    onPress={() => this.handleMenuPress()}
                    {...props}
                  />
                );
              }

              return (
                <NavLink
                  key={key}
                  to={path || '/'}
                  component={NavButton}
                  {...props}
                />
              )
            })
          }
        </FooterTab>
      </Footer>
    );
  }
}

LayoutFooter.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  views: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default LayoutFooter;
