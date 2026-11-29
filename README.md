# Node Starter Template

A reusable Node.js starter project using:

- Node.js (ES Modules)
- Express
- Zod
- ESLint (Flat Config)
- Prettier
- Native Node Test Runner

## Requirements

- Node.js 26+
- npm

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file:

```env
PORT=3000
APP_NAME=Node Starter
```

Or copy from:

```bash
cp .env.example .env
```

## Run the Application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## API

### Health Check

```http
GET /health
```

Response:

```json
{
  "status": "ok"
}
```

## Scripts

```bash
npm start
```

Start the application.

```bash
npm run dev
```

Run with watch mode and environment variables.

```bash
npm test
```

Run tests.

```bash
npm run lint
```

Lint the codebase.

```bash
npm run format
```

Format files using Prettier.

```bash
npm run check
```

Run linting and tests together.

## Project Structure

```text
node-starter/
├── src/
│   ├── config.js
│   └── index.js
├── test/
│   └── health.test.js
├── .env.example
├── .gitignore
├── .nvmrc
├── eslint.config.js
├── package.json
└── README.md
```

## Quality Checks

```bash
npm run check
npm audit
npm outdated
```

## Git

```bash
git clone <repo-url>
npm ci
npm run dev
```

## License

MIT
