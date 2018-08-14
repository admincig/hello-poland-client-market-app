export default function getContactProps(vo) {
  const { email, phone } = vo;

  const contactFields = [
    { iconName: 'mail', label: email },
    { iconName: 'phone', label: phone },
  ];

  return contactFields.filter(({ label }) => label && label.length > 0);
};
