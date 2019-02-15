import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'react-router-native';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { CardItem, Container, Content, List, Text } from 'native-base';
import format from 'date-fns/format';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as newsActions,
  selectors as newsSelectors,
} from '../../../shared/redux/news';
import Layout from '../../container/layout';
import i18n from './i18n/pl';
import Loader from '../../component/loader/loader';
import ViewHeader from './component/header';
import TileItem from '../../component/TileItem';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fcfcfc',
  },
  content: {
    flexGrow: 1,
  },
  list: {
    padding: 12,
  },
});

class InspirationsList extends Component {
  componentDidMount() {
    this.setHeaderTitle(i18n.title);
    this.fetchPostsList();
  }

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  fetchPostsList = () => {
    const { fetchPosts } = this.props;

    fetchPosts();
  };

  render() {
    const { posts } = this.props;

    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          <ViewHeader />
          {posts && !posts.data
            ? <Loader />
            : null
          }
          {posts && posts.data && posts.data.length
            ? <List style={styles.list}>
              {posts.data.map((post) => {
                const name = post.description ? `${post.description.substring(0, 65)}...` : post.name;

                return (
                  <Link
                    key={post.id}
                    activeOpacity={1}
                    component={TouchableOpacity}
                    to={`/inspirations/${post.id}`}
                  >
                    <TileItem
                      data={{
                        name,
                        picture: post['full_picture'],
                      }}
                    >
                      <CardItem>
                        <Text note>{`${format(post['updated_time'], 'DD.MM.YYYY')}`}</Text>
                      </CardItem>
                    </TileItem>
                  </Link>
                );
              })}
            </List>
            : null
          }
        </Content>
      </Container>
    );
  }
}

InspirationsList.propTypes = {
  fetchPosts: PropTypes.func.isRequired,
  posts: PropTypes.shape({}).isRequired,
  setTitle: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  posts: newsSelectors.getPosts(state),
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
)(InspirationsList);
