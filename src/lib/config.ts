export const serverApi: string = `${process.env.REACT_APP_API_URL}`;

// Backend Mongo Decimal128 maydonlarini ({ $numberDecimal: "12.5" }) oddiy songa aylantiradi
export const getPrice = (price: any): number =>
  price && typeof price === 'object' && '$numberDecimal' in price
    ? parseFloat(price.$numberDecimal)
    : price;

export const Messages = {
  error1: 'Something went wrong',
  error2: 'Please login first',
  error3: 'Please fulfill all inputs',
  error4: ' Message is empty ',
  error5: 'Only imaages with jpeg ,jpg, png format allowed',
};
