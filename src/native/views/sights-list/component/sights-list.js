import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Card, CardItem, Content, List, Text, Thumbnail } from 'native-base';
import { Image } from 'react-native';
import i18n from '../i18n/pl';
import EmptyResults from '../../../component/empty-results/empty-results';
import Loader from '../../../component/loader/loader';

class SightsList extends Component {
  state = {
    isReady: false,
  };

  componentWillMount() {
    this.fetchItems();
  }

  fetchItems = async () => {
    await this.props.fetchList();

    this.setState({
      isReady: true,
    });
  };

  render() {
    const { isReady } = this.state;
    const { baseURL, fetchList, sights } = this.props;

    if (!isReady) {
      return <Loader />
    }

    return sights.length ?
      <Content>
        <List
          dataArray={sights}
          renderRow={(sight) => (
            <Card key={sight.id}>
              <CardItem header>
                <Text>{sight.name}</Text>
              </CardItem>
              <CardItem cardBody>
                <Image
                  source={{uri: `${baseURL}${sight.mainImage}`}}
                  style={{height: 200, width: null, flex: 1}}
                />
              </CardItem>
            </Card>
          )}
        />
      </Content>
      :
      <EmptyResults
        message={i18n.emptyResults}
        refreshHandler={fetchList}
      />
    ;
  }
}

SightsList.propTypes = {
  baseURL: PropTypes.string.isRequired,
  sights: PropTypes.arrayOf(PropTypes.object).isRequired,
  fetchList: PropTypes.func.isRequired,
};

export default SightsList;
