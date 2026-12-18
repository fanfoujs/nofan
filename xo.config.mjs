const xoConfig = [
	{
		files: ['**/*.ts'],
		languageOptions: {
			parserOptions: {
				projectService: {
					// eslint-disable-next-line camelcase
					EXPERIMENTAL_backend: 'tsgo',
				},
			},
		},
	},
	{
		prettier: true,
		rules: {
			'sort-imports': [
				'error',
				{
					ignoreCase: false,
					ignoreDeclarationSort: true,
					ignoreMemberSort: false,
					memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single'],
					allowSeparatedGroups: false,
				},
			],
			'import-x/order': [
				'error',
				{
					groups: ['builtin', 'external', 'parent', 'sibling', 'index'],
					alphabetize: {
						order: 'asc',
						caseInsensitive: true,
					},
					warnOnUnassignedImports: true,
					'newlines-between': 'never',
				},
			],
			'@typescript-eslint/strict-boolean-expressions': 'off',
			'unicorn/no-process-exit': 'off',
		},
	},
];

export default xoConfig;
