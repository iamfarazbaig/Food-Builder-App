export default {
  stories: ['../src/stories/*.stories.js'],
  framework: { name: '@storybook/react-vite', options: {} },
  viteFinal: async (config) => ({
    ...config,
    optimizeDeps: { ...config.optimizeDeps, esbuildOptions: { loader: { '.js': 'jsx' } } }
  })
};
