//global root reducer
import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import * as serviceWorker from './serviceWorker';
import {BrowserRouter} from 'react-router-dom'
import { Provider} from 'react-redux'
import store from './store/store'

const app = ( 
    <Provider store={store}>{/* we connected the store created by redux with our react app */}
        <BrowserRouter>{/* routing enabled! */}
            <App />
        </BrowserRouter>
    </Provider>
   
)

createRoot(document.getElementById('root')).render(app);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
