const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const libRoot = path.resolve(projectRoot, '../styled');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [libRoot];

config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
];

config.resolver.extraNodeModules = {
  'react-native-short-style': libRoot,
  'react': path.resolve(projectRoot, 'node_modules/react'),
  'react-native': path.resolve(projectRoot, 'node_modules/react-native'),
  'react-native-web': path.resolve(projectRoot, 'node_modules/react-native-web'),
};

// Prevent Metro from reading ../styled/node_modules
config.resolver.blockList = [
  new RegExp(`${path.resolve(libRoot, 'node_modules').replace(/[/\\]/g, '[/\\\\]')}.*`),
];

// Add font / ttf extensions
config.resolver.assetExts.push("ttf", "png", "jpg", "jpeg");

module.exports = config;
