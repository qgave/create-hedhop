# create-hedhop

A modern CLI tool for scaffolding [Hedhop](https://www.npmjs.com/package/hedhop) projects quickly.

## Usage

The fastest way to start is by running:

```bash
npm create hedhop@latest
```

Follow the interactive prompts to configure your new project.

### Arguments

You can pass the project name directly:

```bash
npm create hedhop@latest my-project
```

Available options:
- `--no-install`: Skip automatic dependency installation.

## Local Development

If you want to contribute or test changes locally on the CLI:

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the project in watch mode:
   ```bash
   npm run dev
   ```
4. Test the CLI in another directory pointing to the built binary:
   ```bash
   node path/to/create-hedhop/dist/index.js test-project-name
   ```

## Project Structure

- `src/`: CLI source code.
- `templates/`: Templates that will be copied when generating a new project.
  - `default/`: Default template with basic Vite and React configuration.

## License

MIT © [qgave]
