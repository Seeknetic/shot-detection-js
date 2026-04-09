/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.(t|j)sx?$': ['@swc/jest', { sourceMaps: 'inline' }],
  },
  moduleNameMapper: {
    '^seeknetic-shot-detection$': '<rootDir>/src/index.ts',
    '^seeknetic-shot-detection/(.*)$': '<rootDir>/src/$1',
  },
};
