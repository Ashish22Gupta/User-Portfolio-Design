import React from "react";
import { PiggyBank, Wallet, Edit3, Trash2, Calendar, CreditCard, Download } from "lucide-react";

export default function Billing() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Billing</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
          <Calendar className="h-5 w-5" />
          <span>March 2023</span>
        </button>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Credit Card */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-6 rounded-xl shadow-lg h-fit">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Credit Card</h2>
            <CreditCard className="h-6 w-6 text-indigo-300" />
          </div>
          <div className="mt-8 mb-6">
            <div className="text-sm text-indigo-200 mb-1">Card Number</div>
            <div className="text-xl font-mono tracking-wider">•••• •••• •••• 7852</div>
          </div>
          <div className="flex justify-between">
            <div>
              <div className="text-xs text-indigo-200">Card Holder</div>
              <div className="text-sm font-medium">Jack Peterson</div>
            </div>
            <div>
              <div className="text-xs text-indigo-200">Expires</div>
              <div className="text-sm font-medium">11/22</div>
            </div>
            <div className="flex items-end">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" 
                alt="Mastercard" 
                className="h-8"
              />
            </div>
          </div>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 h-fit">
            <div className="flex items-center justify-between">
              <PiggyBank className="h-8 w-8 text-indigo-500" />
              <span className="text-xs font-medium px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full">Monthly</span>
            </div>
            <div className="mt-4">
              <div className="text-xs text-gray-500">Salary</div>
              <div className="text-lg font-bold text-gray-800">$2,000</div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 h-fit">
            <div className="flex items-center justify-between">
              <Wallet className="h-8 w-8 text-blue-500" />
              <span className="text-xs font-medium px-2 py-1 bg-blue-50 text-blue-600 rounded-full">Available</span>
            </div>
            <div className="mt-4">
              <div className="text-xs text-gray-500">PayPal Balance</div>
              <div className="text-lg font-bold text-gray-800">$455.00</div>
            </div>
          </div>
        </div>

        {/* Invoices */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 j">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-gray-800">Recent Invoices</h3>
            <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
              View All
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {[
              { date: "March, 01 2023", id: "MS-415646", amount: "$180" },
              { date: "February, 10 2023", id: "MS-415647", amount: "$250" },
              { date: "April, 05 2023", id: "MS-415648", amount: "$120" }
            ].map((invoice, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                <div>
                  <div className="text-sm font-medium text-gray-600">{invoice.date}</div>
                  <div className="text-xs text-gray-400">#{invoice.id}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-sm font-semibold">{invoice.amount}</div>
                  <button className="text-gray-400 hover:text-indigo-600">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Payment Methods</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { type: "Mastercard", last4: "7852", primary: true },
            { type: "Visa", last4: "5248", primary: false }
          ].map((card, i) => (
            <div key={i} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-16 rounded flex items-center justify-center ${card.type === "Mastercard" ? "bg-indigo-100" : "bg-blue-100"}`}>
                  <img
                    src={`https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/${card.type === "Mastercard" ? "mastercard.svg" : "visa.svg"}`}
                    alt={card.type}
                    className="h-6"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium">{card.type}</div>
                  <div className="text-xs text-gray-500">**** **** **** {card.last4}</div>
                  {card.primary && (
                    <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full mt-1">Primary</span>
                  )}
                </div>
              </div>
              <button className="text-gray-400 hover:text-indigo-600">
                <Edit3 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Billing Information & Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Billing Information */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Billing Information</h2>
          <div className="space-y-4">
            {[
              { name: "Oliver Liam", company: "Viking Burrito", email: "oliver@burrito.com", vat: "FRB1235476" },
              { name: "Lucas Harper", company: "Stone Tech Zone", email: "lucas@stone-tech.com", vat: "FRB1235477" },
              { name: "Ethan James", company: "Fiber Notion", email: "ethan@fiber.com", vat: "FRB1235478" }
            ].map((info, i) => (
              <div key={i} className="flex justify-between items-start p-4 border border-gray-200 rounded-lg">
                <div>
                  <div className="font-medium">{info.name}</div>
                  <div className="text-sm text-gray-500 mt-1">{info.company}</div>
                  <div className="text-sm text-gray-500">{info.email}</div>
                  <div className="text-xs text-gray-400 mt-1">VAT: {info.vat}</div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full">
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full">
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h2>
          <div className="space-y-4">
            {[
              { name: "Netflix", date: "27 March 2023", amount: "-$2,500", type: "subscription" },
              { name: "Apple", date: "23 March 2023", amount: "+$2,000", type: "deposit" },
              { name: "Stripe", date: "25 March 2023", amount: "+$750", type: "deposit" }
            ].map((transaction, i) => (
              <div key={i} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${transaction.type === "subscription" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
                    {transaction.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium">{transaction.name}</div>
                    <div className="text-sm text-gray-500">{transaction.date}</div>
                  </div>
                </div>
                <div className={`font-semibold ${transaction.type === "subscription" ? "text-red-600" : "text-green-600"}`}>
                  {transaction.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}