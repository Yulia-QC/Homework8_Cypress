# Homework 8: ClickUp API tests with Cypress

This project contains API tests for ClickUp Goals.

## Covered endpoints

- `GET /team/{team_id}/goal` - get goals list
- `POST /team/{team_id}/goal` - create goal
- `GET /goal/{goal_id}` - get goal by id
- `PUT /goal/{goal_id}` - update goal
- `DELETE /goal/{goal_id}` - delete goal

## Test scenarios

1. Full goal lifecycle:
   - create a goal
   - get the created goal
   - update the goal
   - delete the goal
2. Get goals list with valid token.
3. Check that goals list cannot be received with invalid token.

## How to run

1. Install dependencies:

```bash
npm install
```

```bash
npm install cypress --save-dev
```

```bash
npx cypress verify
```

```bash
npm install dotenv --save-dev
```

2. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

3. Add your ClickUp token and Workspace ID to `.env`:

```env
CLICKUP_TOKEN=your_clickup_token_here
TEAM_ID=your_workspace_id_here
```

4. Run tests:

```bash
npm test
```

or open Cypress UI:

```bash
npx cypress open
```

