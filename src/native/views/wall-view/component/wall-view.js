import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Linking, StyleSheet } from 'react-native';
import { Body, Container, Content, Left, List, ListItem, Text, Thumbnail } from 'native-base';
import format from 'date-fns/format';
import i18n from '../i18n/pl';
import Loader from "../../../component/loader/loader";
import ViewHeader from './header';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fcfcfc',
  },
  content: {
    flexGrow: 1,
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
            ? <List>
                {posts.data.map((post) => (
                  <ListItem
                    key={post.id}
                    onPress={() => Linking.openURL(post.permalink_url)}
                    thumbnail
                  >
                    <Left>
                      <Thumbnail square source={{ uri: post.picture }} />
                    </Left>
                    <Body>
                      <Text>{`${post.description.substring(0, 50)}...`}</Text>
                      <Text note>{`${format(post.updated_time, 'DD.MM.YYYY')}`}</Text>
                    </Body>
                  </ListItem>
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
