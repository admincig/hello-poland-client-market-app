import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Content } from 'native-base';
import Loader from '../../../component/loader/loader';
import SightImages from './images';
import SightHeader from './header';
import SightOpeningHours from './opening-hours';
import SightDescription from './description';
import SightTickets from './tickets';
import SightLocation from './location';
import SightContact from './contact';
import { styles } from './styles';

class SightView extends Component {
  componentWillMount() {
    this.fetchSight();
  }

  fetchSight = () => {
    const { fetchItem, match } = this.props;
    const { params } = match;

    fetchItem(params.id);
  };

  isReady = (data) => {
    return !!Object.keys(data).length;
  };

  render() {
    const { baseURL, sight } = this.props;

    if (!this.isReady(sight)) {
      return <Loader />;
    }

    return (
      <Content contentContainerStyle={styles.content}>
        <SightImages
          baseURL={baseURL}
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
        <SightTickets tickets={sight.tickets} />
        <SightLocation />
        <SightContact />
      </Content>
    );
  }
}

SightView.propTypes = {
  baseURL: PropTypes.string.isRequired,
  fetchItem: PropTypes.func.isRequired,
  sight: PropTypes.shape({}).isRequired,
};

export default SightView;
