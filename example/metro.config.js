const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '..');

const config = getDefaultConfig(projectRoot);

// Watch the parent directory for the library source
config.watchFolders = [workspaceRoot];

// Resolve modules from the parent workspace
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Don't watch node_modules to avoid "too many open files" error
config.watchFolders = [
  path.resolve(workspaceRoot, 'src'),
  projectRoot,
];

module.exports = config;
