import config from '@iobroker/ox-config';

export default {
    ...config,
    // src-admin has its own oxlint.config.mts and is checked by the same run
    ignorePatterns: [
        ...config.ignorePatterns,
        '/admin/',
        '/test/',
        '/*.config.*',
        '/tasks.ts',
        '**/adapter-config.d.ts',
    ],
    rules: {
        'require-await': 'off',
        'typescript/require-await': 'off',
        'no-unused-vars': 'off',
        'unicorn/numeric-separators-style': [
            'warn',
            {
                number: { minimumDigits: 5, groupLength: 3 },
                hexadecimal: { minimumDigits: 0, groupLength: 2 },
                binary: { minimumDigits: 0, groupLength: 4 },
                octal: { minimumDigits: 0, groupLength: 3 },
            },
        ],
    },
};
