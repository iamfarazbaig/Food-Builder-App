import React from 'react';
import { renderToString } from 'react-dom/server';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import store from './store/store';

it('renders the app with its router and store', () => {
  const html = renderToString(<Provider store={store}><MemoryRouter initialEntries={['/auth']}><App /></MemoryRouter></Provider>);
  expect(html).toContain('Food Builder');
});
