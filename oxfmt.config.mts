import config from '@iobroker/ox-config/oxfmt.config.mjs';

export default {
    ...config,
    ignorePatterns: [
        ...config.ignorePatterns,
        '/admin/',
        '/test/',
        '/src-admin/build/',
        '/*.config.mjs',
        '/tasks.ts',
        '**/adapter-config.d.ts',
    ],
};
