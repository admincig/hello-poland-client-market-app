import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { StyleSheet } from 'react-native';
import { Container, Content } from 'native-base';
import format from 'date-fns/format';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as newsActions,
  selectors as newsSelectors,
} from '../../../shared/redux/news';
import Layout from '../../container/layout';
import EmptyResults from '../../component/empty-results/empty-results';
import MainImage from '../../component/ViewSection/MainImage';
import i18n from './i18n/pl';
import Headline from '../../component/ViewSection/Headline';
import Description from "../../component/ViewSection/Description";

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fcfcfc',
  },
  content: {
    flexGrow: 1,
    paddingBottom: 20,
  },
});

class InspirationsView extends Component {
  componentDidMount() {
    const { post } = this.props;

    if (post.name && post.name.length) {
      this.setHeaderTitle(post.name);
    }
  }

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  render() {
    const { post } = this.props;

    if (!Object.keys(post).length) {
      return <EmptyResults message={i18n.notFound} />;
    }

    const postDate = format(post['updated_time'], 'DD.MM.YYYY');

    return (
      <Container>
        <Content contentContainerStyle={styles.content}>
          <MainImage data={post['full_picture']} />
          <Headline primary={post.name} secondary={postDate} />
          <Description full description={post.description} />
        </Content>
      </Container>
    );
  }
}

InspirationsView.propTypes = {
  post: PropTypes.shape({}),
  setTitle: PropTypes.func.isRequired,
};

InspirationsView.defaultProps = {
  post: {},
};

const mapStateToProps = (state, { match: { params } }) => ({
  post: newsSelectors.getPostById(state, params.id),
});

const mapDispatchToProps = {
  setTitle: headerActions.setTitle,
  fetchPosts: newsActions.fetchList,
};

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    backButton: true,
    footer: true,
  }),
)(InspirationsView);
