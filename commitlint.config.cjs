module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Type enum - allowed commit types
    "type-enum": [
      2,
      "always",
      [
        "feat", // New feature
        "fix", // Bug fix
        "docs", // Documentation only changes
        "style", // Changes that don't affect code meaning (formatting, etc.)
        "refactor", // Code change that neither fixes a bug nor adds a feature
        "perf", // Performance improvement
        "test", // Adding or updating tests
        "build", // Changes to build system or dependencies
        "ci", // Changes to CI configuration
        "chore", // Other changes that don't modify src or test files
        "revert", // Revert a previous commit
      ],
    ],
    // Subject line must not be empty
    "subject-empty": [2, "never"],
    // Subject must be lowercase
    "subject-case": [2, "always", "lower-case"],
    // Maximum header length
    "header-max-length": [2, "always", 100],
    // Body should be wrapped at 100 characters
    "body-max-line-length": [2, "always", 100],
    // Footer should be wrapped at 100 characters
    "footer-max-line-length": [2, "always", 100],
  },
};
