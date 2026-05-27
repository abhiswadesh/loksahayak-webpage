# CLAUDE.md

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:

- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:

- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:

- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Plan mode discipline

When plan mode is active, always present a plan of action and wait for user approval before making any change — no matter how small. Never skip straight to edits while plan mode is active.

## 5. About project

this project is targeted for helping the people from rural areas in India. We are starting from North of India

Below is how this social service works

- people raise a query about their issues in this page
- our team in the backend will work on the query and give the resolution. The resolution will be provide either in the whatsapp or making a phone call.

We are working with Pulin foundation (web: https://pulinfoundation.org/ fb: https://pulinfoundation.org/). This is an NGO uplifting underprivileged women, children, and communities through education and health initiatives.

## 6. Function and variable naming

- make sure the names are self explantory, don't shy away from being verbose to make code easy to read

## 6. Self Improvement

If you have done something wrong, which i had to correct. To not repeat it twice make a concise and crisp rule for it and add an entry here.

--
