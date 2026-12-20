import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";

export default tseslint.config(
  // HD-2D towns (fork): the town generator is plain JavaScript ported as it is from the prototype.
  {
    ignores: [
      "dist/**",
      "public/**",
      "src/lib/hd2d/**",
      "src/lib/overworld3d/**",
      "src/lib/board3d/*.js",
      "src/lib/dungeon3d/*.js",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: { "react-hooks": reactHooks },
    rules: {
      // The project does not use React Compiler yet. Its lint rules run the
      // compiler over every component and make Babel rewrite oversized TSX
      // files solely for analysis, so keep the two core Hooks checks only.
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "no-empty-pattern": "off",
    },
  },
);
