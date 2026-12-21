import React from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import Food from '../components/Food/Food';
import Navbaritems from '../components/Navbar/Navbaritems/Navbaritems';
import SideDrawer from '../components/Navbar/SideDrawer/SideDrawer';
import Toolbar from '../components/Navbar/Toolbar/Toolbar';
import Order from '../components/Order/Order';
import store from '../store/store';

export default {
  title: 'App',
  decorators: [(Story) => <Provider store={store}><MemoryRouter><Story /></MemoryRouter></Provider>]
};
export const ToolbarPreview = { render: () => <Toolbar /> };
export const SideDrawerPreview = { render: () => <SideDrawer /> };
export const NavbarItems = { render: () => <Navbaritems /> };
export const OrderPreview = { render: () => <Order ingredients="Patty (1) cheese (1) chilli (1) lettuce (1)" price="12" /> };
export const FoodPreview = { render: () => <Food ingredients={{ patty: 1, cheese: 1, chilli: 1, lettuce: 1 }} /> };
