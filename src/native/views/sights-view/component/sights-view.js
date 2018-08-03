import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Container, Content } from 'native-base';
import _isPlainObject from 'lodash/isPlainObject';
import Loader from '../../../component/loader/loader';
import Offline from '../../../component/offline';
import SightImages from './images';
import SightHeader from './header';
import SightOpeningHours from './opening-hours';
import SightDescription from './description';
import ContactInformation from '../../../component/ViewSection/ContactInformation';
import Events from '../../../component/ViewSection/Events';
import Location from '../../../component/ViewSection/Location'
import getContactProps from '../../../component/ViewSection/utils/contact';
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

  shouldComponentRender = (props) => {
    return _isPlainObject(props) && !!Object.keys(props).length;
  };

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  render() {
    if (!this.shouldComponentRender(this.props.sight)) {
      const { isConnected } = this.props;

      return isConnected ? <Loader /> : <Offline />;
    }

    const { sight } = this.props;

    return (
      <Container>
        <Content contentContainerStyle={styles.content}>
          <SightImages
            images={sight.images}
            mainImage={sight.mainImage}
          />
          <SightHeader
            score={sight.score}
            subtitle={sight.lead}
            title={sight.name}
          />
          <SightOpeningHours openingHours={sight.openingHours} />
          <SightDescription description={sight.description} />
          <Events events={sight.sightEvents} />
          <Location location={sight.location} />
          <ContactInformation fields={getContactProps(sight)} />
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
  sight: PropTypes.shape({}),
};

SightView.defaultProps = {
  sight: null,
};

export default SightView;
