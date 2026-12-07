
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: ["dist/**", "node_modules/**"],
  },
  {
    files: ["**/*.js", "**/*.ts"],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: globals.node,
    },
    rules:{
        'dot-notation':'error'
    }
  },
  ...tseslint.configs.recommended,
  
);
