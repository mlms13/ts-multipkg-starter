//==============================================================================
// lint-staged runs oxlint --fix and prettier --write on staged files only. Each
// file is linted with the nearest .oxlintrc.json, so its package's own config
// applies. The pre-commit hook typechecks affected packages first, which also
// builds the declarations that type-aware lint reads.
//==============================================================================

module.exports = {
  // Mirrors each package's `lint` script (`oxlint src tests`); keep them in step
  'packages/*/{src,tests}/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}': [
    'oxlint --fix',
    'prettier --write',
  ],

  // Package-level config files (vitest, tsdown) - format only
  'packages/*/*.{ts,mts}': ['prettier --write'],

  // CSS, JSON, Markdown, and other files - format only
  'packages/*/src/**/*.{css,json,md}': ['prettier --write'],
  '*.{json,md}': ['prettier --write'],

  // Root-level TS config files are covered by the root .oxlintrc.json. The "./"
  // keeps this to the root: a glob without a slash matches at any depth.
  './*.{ts,mts}': ['oxlint --fix', 'prettier --write'],

  // Other root-level config files
  '*.{js,mjs,cjs,json}': ['prettier --write'],
};
