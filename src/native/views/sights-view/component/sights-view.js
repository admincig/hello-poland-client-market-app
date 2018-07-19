import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Container, Content } from 'native-base';
import Loader from '../../../component/loader/loader';
import Offline from '../../../component/offline';
import SightImages from './images';
import SightHeader from './header';
import SightOpeningHours from './opening-hours';
import SightDescription from './description';
import SightLocation from './location';
import SightContact from './contact';
import Events from '../../../component/ViewSection/Events';
import { styles } from './styles';

class SightView extends Component {
  componentWillMount() {
    this.fetchSight();
  }

  componentWillUpdate(nextProps) {
    const { sight } = nextProps;

    if (sight && sight.name) {
      this.setHeaderTitle(sight.name);
    }
  }

  componentWillUnmount() {
    const { clearItem } = this.props;

    clearItem();
  }

  fetchSight = () => {
    const { fetchItem, match } = this.props;
    const { params } = match;

    fetchItem(params.id);
  };

  isReady = (data) => {
    return !!Object.keys(data).length;
  };

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  render() {
    const { isConnected, sight } = this.props;

    if (!this.isReady(sight)) {
      return isConnected ? <Loader /> : <Offline />;
    }

    const { email, mainImage, phone, sightEvents, website } = sight;
    const contact = {
      email,
      phone,
      website,
    };

    return (
      <Container>
        <Content contentContainerStyle={styles.content}>
          <SightImages
            images={sight.images}
            mainImage={mainImage}
          />
          <SightHeader
            score={sight.score}
            subtitle={sight.lead}
            title={sight.name}
          />
          <SightOpeningHours openingHours={sight.openingHours} />
          <SightDescription description={sight.description} />
          <Events events={sightEvents} />
          {sight.location
            ? <SightLocation location={sight.location} />
            : null
          }
          {email && phone
            ? <SightContact contact={contact} />
            : null
          }
        </Content>
      </Container>
    );
  }
}

SightView.propTypes = {
  addSightEntries: PropTypes.func.isRequired,
  cartViewConfig: PropTypes.shape({}).isRequired,
  clearItem: PropTypes.func.isRequired,
  fetchItem: PropTypes.func.isRequired,
  isConnected: PropTypes.bool,
  sight: PropTypes.shape({}).isRequired,
};

export default SightView;
