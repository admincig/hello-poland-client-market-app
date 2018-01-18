import { logic as authLogic } from '../shared/redux/auth';
import { logic as cartLogic } from '../shared/redux/cart';
import { logic as configLogic } from '../shared/redux/config';
import { logic as sightsLogic } from '../shared/redux/sights';
import { logic as unauthorizedLogic } from '../shared/redux/unauthorized';

import { parseLogic } from '../shared/services/redux-commons';

export default parseLogic({
  ...authLogic,
  ...cartLogic,
  ...configLogic,
  ...sightsLogic,
  ...unauthorizedLogic,
});
