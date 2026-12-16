# Deployment

- [Primary demo](https://algoquest.christianfemia.com)
- [Vercel fallback](https://algo-quest-tau.vercel.app)
- [Repository](https://github.com/ChristianFemia/AlgoQuest) — public, verified December 16, 2026.

Vercel is linked to GitHub’s `main` branch. The app uses Next.js; build with `npm run build`. No environment variables, database, or external service keys are required. Commit/push and repository-visibility changes require the owner’s authorization.

## December 16 verification

Validated HTTPS requests to the custom domain returned HTTP 200 for five main pages, all eight lessons, and the Open Graph/Twitter PNGs. The production browser smoke test completed Binary Search, restored its result after reload, confirmed completion in My progress, and checked mobile width, visible keyboard focus, and motion-off. No warnings/errors were captured for that flow. See the [submission checklist](submission-checklist.md) for evidence and exact limits.

The December 16 documentation/copy cleanup is local until committed and pushed. The live checks cover the previously pushed application; they do not prove that unpushed copy is deployed. After the cleanup is pushed, verify About and the catalogue notice on the custom domain.

## Submission access

Use the custom domain as the PDF’s main demo link, retaining the Vercel URL as a fallback. The course requests a public repository link in the PDF; public source access was confirmed after the owner changed visibility on December 16. Check both links while signed out before submitting. Browser progress does not sync between these two origins.

Older focused deployment evidence remains in `checkpoint-2.md` and `deployment-check.png`.
