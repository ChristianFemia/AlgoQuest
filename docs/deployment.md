# Deployment

- Primary live URL: https://algoquest.christianfemia.com
- Vercel fallback: https://algo-quest-tau.vercel.app
- Lesson: https://algoquest.christianfemia.com/learn/sorting/insertion-sort
- Custom-domain status: homepage and insertion-sort lesson returned HTTP 200 with successful TLS verification on November 13, 2026.
- Repository: https://github.com/ChristianFemia/AlgoQuest (private).

## November 10, 2026 smoke check

The homepage and insertion-sort route returned HTTP 200. The deployed lesson rendered without a sign-in gate. Entering `3, 1`, choosing 2× speed, and playing reached `[1, 3]`, one value comparison, and one rightward shift. The browser warning/error log was empty for this flow. Evidence: `deployment-check.png`. This is a focused deployment smoke check; full feature validation is recorded in checkpoint-2.md.

## Follow-up

Use the verified custom domain as the primary portfolio link and retain Vercel as a fallback. The final PDF still needs a public repository link and the live demo link.
