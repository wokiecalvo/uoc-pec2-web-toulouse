/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
import 'bootstrap';
// import SomeModule from 'some-node-module';

/**
 * Write any other JavaScript below
 */

import { setupNavbarDropdown } from './navbar.js';
import './collapsible.js';


document.addEventListener('DOMContentLoaded', () => {
  setupNavbarDropdown();
});