import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'react-router-native';
import { CardItem, Container, Content, List, Text } from 'native-base';
import format from 'date-fns/format';
import i18n from '../i18n/pl';
import Loader from '../../../component/loader/loader';
import ViewHeader from './header';
import TileItem from '../../../component/TileItem';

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

class WallView extends Component {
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
                {posts.data.map((post) => (
                  <Link
                    key={post.id}
                    activeOpacity={1}
                    component={TouchableOpacity}
                    to={`/news/${post.id}`}
                  >
                    <TileItem
                      data={{
                        name: `${post.description.substring(0, 65)}...`,
                        picture: post.full_picture,
                      }}
                    >
                      <CardItem>
                        <Text note>{`${format(post.updated_time, 'DD.MM.YYYY')}`}</Text>
                      </CardItem>
                    </TileItem>
                  </Link>
                ))}
              </List>
            : null
          }
        </Content>
      </Container>
    );
  }
}

WallView.propTypes = {
  fetchPosts: PropTypes.func.isRequired,
  posts: PropTypes.shape({}).isRequired,
  setTitle: PropTypes.func.isRequired,
};

export default WallView;
