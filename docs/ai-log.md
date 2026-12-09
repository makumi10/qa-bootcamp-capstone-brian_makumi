# AI log

## Test plan review

**Prompt used**

> Review the attached test plan for gaps against the task instructions. Check that it has all seven headings in the required order, ranked risks, scenarios with every required column and an explicit source for each expected result, test data and environment, and specific ship/hold/ship-with-known-risks criteria.
>
> Do not rewrite the plan or invent product requirements. Separate your feedback into:
> 1. Gaps or issues I agree should be fixed, with the section or scenario ID.
> 2. Suggestions I would leave out, with a brief reason.
>
> Treat product-owner answers as pending and keep assumptions clearly labelled. Base your review only on the attached plan and the task instructions.

**Why I asked this way**

I wanted AI to check the plan against the task without rewriting it or treating unconfirmed behavior as a requirement.

**One thing AI raised that I had not thought of**

It pointed out that the proposed no-results search term had not been checked against the live catalogue. I changed the plan to say that I should choose a term only after confirming it returns no products.

**One thing AI missed**

The task instructions say to include boundary cases where they apply, but the plan excludes further price-boundary testing. The AI did not flag that possible conflict. I kept the exclusion because it was part of the agreed scope after the manual price-range check, and will confirm with the trainer whether a boundary case should be added.