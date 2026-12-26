const country = 'India';
const street = '3/2, Alpha Arcade, Infocity Circle';
const city = 'Gandhinagar';
const postalCode = '382010';
const locality = `${city} ${postalCode}, ${country}`;

export const indiaOffice = {
  country,
  street,
  city,
  postalCode,
  locality,
  address: `${street}, ${locality}`,
};
