# WWE Fantasy Risk Roster Update

Root-ready update.

## Added
- Inactive, alumni, producer, rumor, and placeholder roster support
- Risk status fields on talent
- Risk level fields
- Appearance bonus field
- Commissioner notes
- Roster Manager can add/edit risk picks
- Draft cost discounts for risk picks
- Expected weekly show picks can earn large appearance bonuses if risky talent actually appears

## Risk categories
- Active
- Inactive
- Alumni
- Producer
- Rumor
- Placeholder

## Gameplay idea
Risk picks are cheaper to draft, but they may produce little or nothing unless they appear. If they do appear, they can earn a major bonus.

Examples:
- Mystery Opponent
- Surprise Return
- Alumni legend appearance
- Producer appears in an authority segment
- Inactive star returns

## Supabase
Run the updated schema.sql because this adds new talent columns.

Then run seed.sql to add the starter risk picks.

1. supabase/schema.sql
2. supabase/seed.sql

## Build fix
This version fixes the API route title-parser regex issue that caused Vercel build errors.
