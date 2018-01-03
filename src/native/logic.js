import { logic as authLogic } from '../shared/redux/auth';
import { logic as configLogic } from '../shared/redux/config';
import { logic as facilitiesLogic } from '../shared/redux/facilities';
import { logic as unauthorizedLogic } from '../shared/redux/unauthorized';

import { parseLogic } from '../shared/services/redux-commons';

export default parseLogic({
  ...authLogic,
  ...configLogic,
  ...facilitiesLogic,
  ...unauthorizedLogic,
});
