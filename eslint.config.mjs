import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      sourceType: "module",   // 🔥 THIS FIXES YOUR ERROR
      ecmaVersion: "latest",
    },
    rules: {},
  },
];