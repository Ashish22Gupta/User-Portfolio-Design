import React, { useMemo, useState } from 'react';
import { PiggyBank, Wallet, Edit3, Trash2, Calendar, CreditCard, Download } from 'lucide-react';
import { daysAgo, formatDate, formatMoney, formatMonthYear, formatSignedMoney } from '../../utils/format';
import { useToast } from '../Toast';

const initialBillingInfo = [
  { id: 1, name: 'Oliver Liam', company: 'Viking Burrito', email: 'oliver@burrito.com', vat: 'FRB1235476' },
  { id: 2, name: 'Lucas Harper', company: 'Stone Tech Zone', email: 'lucas@stone-tech.com', vat: 'FRB1235477' },
  { id: 3, name: 'Ethan James', company: 'Fiber Notion', email: 'ethan@fiber.com', vat: 'FRB1235478' },
];

const paymentMethods = [
  { type: 'Mastercard', last4: '7852', primary: true, tint: 'bg-indigo-100 text-indigo-600' },
  { type: 'Visa', last4: '5248', primary: false, tint: 'bg-blue-100 text-blue-600' },
];

export default function Billing({ user }) {
  const { notify, notifyDemo } = useToast();
  const [billingInfo, setBillingInfo] = useState(initialBillingInfo);

  const { invoices, transactions, cardExpiry } = useMemo(() => {
    const byNewest = (a, b) => b.date - a.date;
    return {
      invoices: [
        { id: 'MS-415648', date: daysAgo(6), amount: 120 },
        { id: 'MS-415646', date: daysAgo(34), amount: 180 },
        { id: 'MS-415647', date: daysAgo(51), amount: 250 },
      ].sort(byNewest),
      transactions: [
        { name: 'Netflix', date: daysAgo(3), amount: -2500, type: 'subscription' },
        { name: 'Stripe', date: daysAgo(5), amount: 750, type: 'deposit' },
        { name: 'Apple', date: daysAgo(7), amount: 2000, type: 'deposit' },
      ].sort(byNewest),
      cardExpiry: `${String(new Date().getMonth() + 1).padStart(2, '0')}/${String(new Date().getFullYear() + 3).slice(-2)}`,
    };
  }, []);

  const downloadInvoice = (invoice) => {
    const text = `Invoice ${invoice.id}\nDate: ${formatDate(invoice.date)}\nAmount: ${formatMoney(invoice.amount)}\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${invoice.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const removeBillingInfo = (info) => {
    setBillingInfo((list) => list.filter((item) => item.id !== info.id));
    notify(`Removed billing details for ${info.name}.`, 'success');
  };

  const editDemo = () => notifyDemo('Editing is disabled in this demo.');

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex justify-between items-center gap-3">
        <h1 className="text-2xl font-bold text-gray-800">Billing</h1>
        <div className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg">
          <Calendar className="h-5 w-5" />
          <span>{formatMonthYear()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-6 rounded-xl shadow-lg h-fit">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Credit Card</h2>
            <CreditCard className="h-6 w-6 text-indigo-300" />
          </div>
          <div className="mt-8 mb-6">
            <div className="text-sm text-indigo-200 mb-1">Card Number</div>
            <div className="text-xl font-mono tracking-wider">•••• •••• •••• 7852</div>
          </div>
          <div className="flex justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs text-indigo-200">Card Holder</div>
              <div className="text-sm font-medium truncate">{user?.username || 'Jack Peterson'}</div>
            </div>
            <div>
              <div className="text-xs text-indigo-200">Expires</div>
              <div className="text-sm font-medium">{cardExpiry}</div>
            </div>
            <div className="flex items-end">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
                alt="Mastercard"
                className="h-8"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 h-fit">
            <div className="flex items-center justify-between">
              <PiggyBank className="h-8 w-8 text-indigo-500" />
              <span className="text-xs font-medium px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full">Monthly</span>
            </div>
            <div className="mt-4">
              <div className="text-xs text-gray-500">Salary</div>
              <div className="text-lg font-bold text-gray-800">{formatMoney(2000)}</div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 h-fit">
            <div className="flex items-center justify-between">
              <Wallet className="h-8 w-8 text-blue-500" />
              <span className="text-xs font-medium px-2 py-1 bg-blue-50 text-blue-600 rounded-full">Available</span>
            </div>
            <div className="mt-4">
              <div className="text-xs text-gray-500">PayPal Balance</div>
              <div className="text-lg font-bold text-gray-800">{formatMoney(455)}</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-gray-800">Recent Invoices</h3>
            <button
              type="button"
              onClick={() => notifyDemo('This is a demo, so there are no more invoices to show.')}
              className="text-sm text-indigo-600 hover:text-indigo-800 active:text-indigo-800 font-medium"
            >
              View All
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                <div>
                  <div className="text-sm font-medium text-gray-600">{formatDate(invoice.date)}</div>
                  <div className="text-xs text-gray-400">#{invoice.id}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-sm font-semibold">{formatMoney(invoice.amount)}</div>
                  <button
                    type="button"
                    onClick={() => downloadInvoice(invoice)}
                    aria-label={`Download invoice ${invoice.id}`}
                    className="p-1 text-gray-400 hover:text-indigo-600 active:text-indigo-600"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Payment Methods</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paymentMethods.map((card) => (
            <div key={card.type} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-16 rounded flex items-center justify-center ${card.tint}`}>
                  <CreditCard className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-medium">{card.type}</div>
                  <div className="text-xs text-gray-500">**** **** **** {card.last4}</div>
                  {card.primary && (
                    <span className="inline-block text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full mt-1">
                      Primary
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={editDemo}
                aria-label={`Edit ${card.type} card`}
                className="p-2 text-gray-400 hover:text-indigo-600 active:text-indigo-600"
              >
                <Edit3 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Billing Information</h2>
          <div className="space-y-4">
            {billingInfo.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-6">No billing information saved.</p>
            )}
            {billingInfo.map((info) => (
              <div key={info.id} className="flex justify-between items-start gap-3 p-4 border border-gray-200 rounded-lg">
                <div className="min-w-0">
                  <div className="font-medium">{info.name}</div>
                  <div className="text-sm text-gray-500 mt-1">{info.company}</div>
                  <div className="text-sm text-gray-500 break-all">{info.email}</div>
                  <div className="text-xs text-gray-400 mt-1">VAT: {info.vat}</div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => removeBillingInfo(info)}
                    aria-label={`Delete ${info.name}`}
                    className="p-2 text-gray-400 hover:text-red-500 active:text-red-500 hover:bg-red-50 active:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={editDemo}
                    aria-label={`Edit ${info.name}`}
                    className="p-2 text-gray-400 hover:text-indigo-600 active:text-indigo-600 hover:bg-indigo-50 active:bg-indigo-50 rounded-full transition-colors"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h2>
          <div className="space-y-4">
            {transactions.map((transaction) => {
              const isOutgoing = transaction.type === 'subscription';
              return (
                <div key={transaction.name} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        isOutgoing ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                      }`}
                    >
                      {transaction.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium">{transaction.name}</div>
                      <div className="text-sm text-gray-500">{formatDate(transaction.date)}</div>
                    </div>
                  </div>
                  <div className={`font-semibold ${isOutgoing ? 'text-red-600' : 'text-green-600'}`}>
                    {formatSignedMoney(transaction.amount)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
