# Changelog

## 0.1.2 (15 Dec 2026)

- README: example prompts to help you get started.
- Safety Net is now called Safety Net Tests; links updated.

## 0.1.1 (5 Dec 2026)

- Goals tied to a deadline can be measured once, on that date.
- A belief given without its "wrong if" line is asked for, or left out with the reason.
- Anything that could let strangers see people's data now gets a one-line pointer to Open Door Check.
Tested end to end on a second app (a document tracker for a bookkeeping practice) with all six tools in order.

## 0.1.0 (4 Dec 2026)

First version. Two jobs:
- The setup: agrees a goal the person can count (with a before number where known), 1 to 3 things that mustn't get worse, any Belief Check beliefs real use can now test, and a check date with a minimum amount (at least 4 weeks). If no goal was set before launch, it sets one before looking at any numbers, and marks it "set after launch". Reads the app to see what it already counts, and gives builder prompts or other sources for the rest. Saved as RESULTS-PLAN.md through a prompt the person pastes.
- The check: asks for the numbers with their sources, asks once what else changed, gives verdicts (Met, Not met, Too early to tell, Can't tell) by fixed rules, and lays out two or three options without recommending one. Totals only, never details about individual people.
