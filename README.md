# env-guard

env-guard helps create and protect `.env` files in Node.js projects. It can also
check whether environment variables have values.

Requires Node.js 18 or newer.

## Installation

```sh
npm install env-guard
```

## Basic usage

```js
import path from 'node:path';
import env_guard_setup from 'env-guard';

env_guard_setup({
  path: `${process.cwd()}${path.sep}`,
  files: ['.env', '.gitignore'],
});
```

This creates `.env` and `.gitignore` if they do not exist. If `.gitignore`
already exists, env-guard checks that it includes `.env`.

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `path` | `string` | Required | Folder prefix ending with a path separator. |
| `files` | `string[]` | Required | Files to manage: `.env` or `.gitignore`. |
| `validate` | `boolean` | `false` | Check `.env` for variables without values. |

You must provide a `path` and at least one file.

## Validate environment variables

Given this `.env` file:

```dotenv
API_URL=https://api.example.com
API_KEY=
```

Run:

```js
import path from 'node:path';
import env_guard_setup from 'env-guard';

env_guard_setup({
  path: `${process.cwd()}${path.sep}`,
  files: ['.env'],
  validate: true,
});
```

env-guard prints `Missing: API_KEY` when a variable has an empty or
whitespace-only value.

## Output

env-guard prints a status to the console. It does not return a value.

Statuses include:

- `success` - setup completed
- `warning` - `.env` is not protected
- `error` - invalid file configuration
- `Failed` - a required variable is missing

## License

Licensed under the MIT License. See [LICENSE](./LICENSE).