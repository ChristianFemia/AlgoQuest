# Deployment

- Verified live URL: https://algo-quest-tau.vercel.app
- Lesson: https://algo-quest-tau.vercel.app/learn/sorting/insertion-sort
- Planned custom domain: `algoquest.christianfemia.com`
- Custom-domain status: owner reports Namecheap DNS propagation pending; DNS/HTTPS have not been verified.
- Repository: https://github.com/ChristianFemia/AlgoQuest (private).

## November 10, 2026 smoke check

The homepage and insertion-sort route returned HTTP 200. The deployed lesson rendered without a sign-in gate. Entering `3, 1`, choosing 2× speed, and playing reached `[1, 3]`, one value comparison, and one rightward shift. The browser warning/error log was empty for this flow. Evidence: `deployment-check.png`. This is a focused deployment smoke check; full feature validation is recorded in checkpoint-2.md.

## Follow-up

Verify custom-domain DNS, valid HTTPS, and the insertion-sort route after propagation. Then use the custom domain as the primary portfolio link, retaining the Vercel URL as a fallback. Confirm any preferred redirect/canonical-domain behavior separately. The final PDF still needs a public repository link and the live demo link.
