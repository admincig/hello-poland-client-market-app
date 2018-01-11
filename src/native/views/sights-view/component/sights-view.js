import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-native';
import { Content, Text } from 'native-base';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import Loader from '../../../component/loader/loader';
import i18n from '../i18n/pl.json'
import { styles } from './styles';
import SightImages from './images';
import SightHeader from './header';
import SightOpeningHours from './opening-hours';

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
    return !!(Object.keys(data).length);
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
        <SightOpeningHours
          data={sight.openingHours}
        />
        <FlatCard>
          <FlatCardItem header>
            <Text style={flatStyles.header}>{i18n.openingHours}</Text>
          </FlatCardItem>
          <FlatCardItem>
            <Text style={flatStyles.cardBody}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras suscipit lacus metus, quis facilisis arcu semper cursus. Interdum et malesuada fames ac ante ipsum primis in faucibus. Sed non egestas turpis, sit amet pellentesque urna.</Text>
          </FlatCardItem>
        </FlatCard>
        <FlatCard>
          <FlatCardItem>
            <Text>Sight View ({sight.name})</Text>
          </FlatCardItem>
        </FlatCard>
        <FlatCard>
          <FlatCardItem>
            <Text>Sight View ({sight.name})</Text>
          </FlatCardItem>
        </FlatCard>
        <Link to='/sights'>
          <Text>Go to Sights List</Text>
        </Link>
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
