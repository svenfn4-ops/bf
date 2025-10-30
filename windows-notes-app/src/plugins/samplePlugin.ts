import { Plugin } from '../types/index';

const samplePlugin: Plugin = {
    name: 'Sample Plugin',
    description: 'This is a sample plugin for the Windows Notes App.',
    version: '1.0.0',
    activate: () => {
        console.log('Sample Plugin activated');
    },
    deactivate: () => {
        console.log('Sample Plugin deactivated');
    },
};

export default samplePlugin;