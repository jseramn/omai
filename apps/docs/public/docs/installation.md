# Install Omai

Install Omai

Omai components require React 19. Add the component library and tokens package to an existing React project:

npm install @jseramn/omai @jseramn/omai-tokens

For token CSS without the React components, install only @jseramn/omai-tokens.

Import styles

import '@fontsource-variable/geist';
import '@fontsource-variable/jetbrains-mono';
import '@jseramn/omai-tokens/tokens.css';
import '@jseramn/omai-tokens/themes.css';
import '@jseramn/omai-tokens/base.css';
import '@jseramn/omai/styles.css';

Use a component

import { Button, OmaiProvider } from '@jseramn/omai';

See the [repository](https://github.com/jseramn/omai) for API details and the current source-available license.
