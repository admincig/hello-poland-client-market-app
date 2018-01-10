export const variables = {
  padding: 12,
  primaryColor: '#f92c4f',
  borderRadius: 8,
  palanquinDark: 'PalanquinDark_semibold',
  secondaryColor: '#f50e67',
  tertiaryColor: 'rgba(255, 255, 255, 0.2)',
};

export const styles = {
  card: {
    borderRadius: variables.borderRadius,
    overflow: 'hidden',
  },
  container: {
    backgroundColor: '#fcfcfc',
    padding: variables.padding,
  },
  content: {
    flexGrow: 1,
  },
  footer: {
    justifyContent: 'space-between',
  },
  header: {
    backgroundColor: variables.primaryColor,
    paddingLeft: variables.padding,
    paddingRight: variables.padding,
  },
  headline: {
    color: '#fff',
    fontFamily: variables.palanquinDark,
    fontSize: 32,
  },
  image: {
    flex: 1,
    height: 195,
    width: null,
  },
  price: {
    color: variables.primaryColor,
  },
  search: {
    backgroundColor: variables.tertiaryColor,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 6,
    marginTop: variables.padding,
    marginBottom: variables.padding,
  },
  searchIcon: {
    color: '#fff',
    paddingLeft: variables.padding,
  },
  closeIcon: {
    color: '#fff',
    paddingRight: variables.padding,
  },
  searchText: {
    color: '#fff',
    fontSize: 14,
  },
  text: {
    fontFamily: variables.palanquinDark,
    fontSize: 18,
  },
};

