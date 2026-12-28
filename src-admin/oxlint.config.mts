import { reactConfig } from '@iobroker/ox-config';

export default {
    ...reactConfig,
    // options are only accepted in the config of the root directory
    options: undefined,
    ignorePatterns: [...reactConfig.ignorePatterns, '.__mf__temp/', '/*.config.mjs'],
    rules: {
        // tsconfig uses "jsx": "react-jsx"
        'react/react-in-jsx-scope': 'off',
        'jsdoc/require-param-description': 'off',
        'jsdoc/require-returns-description': 'off',
    },
};
