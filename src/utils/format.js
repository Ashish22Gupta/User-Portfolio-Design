const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const numberFmt = new Intl.NumberFormat('en-IN');

export const formatMoney = (amount) => inr.format(amount);

export const formatSignedMoney = (amount) =>
  `${amount < 0 ? '-' : '+'}${inr.format(Math.abs(amount))}`;

export const formatNumber = (n) => numberFmt.format(n);

export const daysAgo = (n) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d;
};

export const formatDate = (date) =>
  date.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });

export const formatMonthYear = (date = new Date()) =>
  date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
