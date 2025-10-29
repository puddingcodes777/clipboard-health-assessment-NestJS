# Implement Top Workers and Top Workplaces Scripts

## Overview
This PR implements two analytics scripts that fetch and display the most active workers and workplaces based on completed shifts. These scripts provide insights into platform usage and worker/workplace performance.

## Changes

### New Files
- **`server/src/scripts/top-workers.ts`** – Fetches and displays the top 3 most active workers
- **`server/src/scripts/top-workplaces.ts`** – Fetches and displays the top 3 most active workplaces

## Features

### Top Workers Script (`top-workers.ts`)
Retrieves the top 3 workers with the most completed shifts.

**Query Logic:**
- Counts completed (non-cancelled) shifts grouped by worker ID
- Filters to only include active workers (status === 0)
- Orders results by shift count (descending)
- Returns top 3 workers

**Output Format:**
```json
[
  { "name": "Worker Name", "shifts": 10 },
  { "name": "Another Worker", "shifts": 8 },
  { "name": "Third Worker", "shifts": 6 }
]
```

**Usage:**
```bash
npm run start:topWorkers
```

### Top Workplaces Script (`top-workplaces.ts`)
Retrieves the top 3 workplaces with the most completed shifts.

**Query Logic:**
- Counts completed (non-cancelled) shifts grouped by workplace ID
- Filters to only include active workplaces (status === 0)
- Orders results by shift count (descending)
- Returns top 3 workplaces

**Output Format:**
```json
[
  { "name": "Workplace Name", "shifts": 15 },
  { "name": "Another Workplace", "shifts": 12 },
  { "name": "Third Workplace", "shifts": 9 }
]
```

**Usage:**
```bash
npm run start:topWorkplaces
```

## Implementation Details

### Database Queries
- Both scripts use Prisma's `groupBy()` function to aggregate shift counts
- Filters exclude cancelled shifts (`cancelledAt IS NULL`)
- Worker script filters by `worker.status === 0` (active workers only)
- Workplace script filters by `workplace.status === 0` (active workplaces only)

### Error Handling
- Scripts exit with code 0 on success
- Scripts exit with code 1 on error and log error details to stderr
- Properly disconnects from Prisma client in both success and failure cases

### Type Safety
- Uses TypeScript interfaces for result type consistency
- Properly typed Prisma queries and responses

## Testing
To verify the scripts work correctly:

1. **Ensure database is seeded:**
   ```bash
   cd server
   npm run prisma migrate dev
   ```

2. **Run the scripts:**
   ```bash
   npm run start:topWorkers
   npm run start:topWorkplaces
   ```

3. **Verify output:**
   - Both scripts should print valid JSON arrays
   - Each array should contain up to 3 objects with `name` and `shifts` properties
   - Shift counts should be accurate based on seeded data

## Notes
- Scripts are designed as one-off analytics tools and run to completion
- They use direct Prisma Client instantiation (not NestJS dependency injection)
- Output is JSON formatted with 2-space indentation for readability
- Suitable for use with CI/CD pipelines or scheduled tasks

## Related PR/Issue
Addresses the analytics requirement to identify top performers on the platform.
