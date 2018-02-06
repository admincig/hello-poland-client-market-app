export const variables = {
  padding: 12,
  primaryColor: '#f92c4f',
  borderRadius: 8,
  palanquinDark: 'PalanquinDark_semibold',
  secondaryColor: '#f50e67',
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
    backgroundColor: '#fff',
    borderRadius: 0,
    borderTopWidth: 0,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    paddingLeft: variables.padding,
    paddingRight: variables.padding,
  },
  headline: {
    color: variables.primaryColor,
    fontFamily: variables.palanquinDark,
    fontSize: 32,
    lineHeight: 36,
    paddingTop: 2,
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
    borderColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 6,
    marginTop: variables.padding,
    marginBottom: variables.padding,
  },
  searchIcon: {
    color: 'rgba(0, 0, 0, 0.5)',
    paddingLeft: variables.padding,
  },
  closeIcon: {
    color: 'rgba(0, 0, 0, 0.5)',
    paddingRight: variables.padding,
  },
  searchText: {
    color: 'rgba(0, 0, 0, 0.5)',
    fontSize: 14,
  },
  text: {
    fontFamily: variables.palanquinDark,
    fontSize: 18,
  },
};

