# Custom Reporter + VSCode Extension Issue

## Steps to reproduce:

1. Open VSCode and make sure the official Playwright VSCode extension is installed.

2. Using VSCode, run the "a.spec.ts" test
3. Try running the test one more time

## Actual

Unable to re-run the test

## Expected

The test is re-runnable.

## Investigation

This happens since custom reporter holds the playwright execution process after
the first execution is complete.

I'd like to have a way to detect when tests are run so that I can
avoid serving my custom report.
