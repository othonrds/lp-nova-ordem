# Security Considerations

## Known Vulnerabilities

As of February 27, 2025, this project has one known high severity vulnerability in Next.js (version 13.5.6):

- **Next.js Server-Side Request Forgery in Server Actions** (GHSA-fr5h-rqp8-mj6g)
- **Next.js Cache Poisoning** (GHSA-gp8f-8m3g-qvj9)
- **Denial of Service condition in Next.js image optimization** (GHSA-g77x-44xx-532m)
- **Next.js authorization bypass vulnerability** (GHSA-7gfc-8cq8-jh5f)
- **Next.js Allows a Denial of Service (DoS) with Server Actions** (GHSA-7m27-7ghc-44w9)

## Decision

We have decided to accept these vulnerabilities temporarily for the following reasons:

1. Updating to Next.js 13.5.8 or higher causes compatibility issues with our current setup
2. The application is functioning correctly with the current version
3. We are not using Server Actions or the specific features affected by these vulnerabilities

## Mitigation Plan

1. Monitor for new releases of Next.js that might fix these vulnerabilities without breaking compatibility
2. Plan for a more comprehensive update in the future that addresses these vulnerabilities
3. Implement additional security measures at the infrastructure level (e.g., WAF, rate limiting) to mitigate potential exploitation

## Review Date

This decision will be reviewed by December 31, 2025, or sooner if a compatible fix becomes available. 