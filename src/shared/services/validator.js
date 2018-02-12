const hasValue = (value) => {
  return !!(value != null && value.toString().length);
};

export default function validate(value, constraints = {}) {
  const { lengthMax, lengthMin, required } = constraints;
  let valid = true;
  let messages = [];

  if (required && required.value === true && !hasValue(value)) {
    valid = false;
    messages.push(required.message);
  }

  if (value != null && lengthMax && lengthMax.value < value.length) {
    valid = false;
    messages.push(lengthMax.message.replace('{value}', lengthMax.value));
  }

  if (value != null && lengthMin && lengthMin.value > value.length) {
    valid = false;
    messages.push(lengthMin.message.replace('{value}', lengthMin.value));
  }

  return {
    messages,
    valid,
  };
}
