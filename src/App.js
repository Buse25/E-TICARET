// App.js
import React from 'react';
import Header from './components/Header';
import PageContainer from './container/PageContainer';
import RouterConfig from './config/RouterConfig';
import { BrowserRouter } from 'react-router-dom'; // <-- EKLE

function App() {
  return (
    <BrowserRouter> {/* <-- TÜM UYGULAMAYI SAR */}
      <PageContainer>
        <Header />       {/* artık Router context’inde */}
        <RouterConfig /> {/* Routes burada kalacak */}
      </PageContainer>
    </BrowserRouter>
  )
}

export default App;
