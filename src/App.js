import React from 'react';
import Main from './Components/Main';
import { ToastProvider } from './Components/Toast';

const App = () => (
  <ToastProvider>
    <Main />
  </ToastProvider>
);

export default App;
