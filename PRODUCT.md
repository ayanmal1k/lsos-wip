# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal weight:

- **Project founders.** Teams that already have a token and an active community (on X, Telegram or Discord) and are deciding where to launch a sister token or utility expansion. Their job: pick a launchpad that protects their launch from snipers and copycats, costs nothing upfront, and gives them working community tools on day one. The site's main action is getting them to apply for one of the 10 Genesis Partner slots.
- **Presale investors.** Solana buyers deciding whether a launch on LSOS is safe to put money into. Their job: check that liquidity is locked, team tokens vest, refunds happen automatically if the softcap is missed, and bots can't buy ahead of them.

Every page has to win the founder's application while proving to the investor that the protections are enforced by code.

## Product Purpose

Launch Safe on Solana (LSOS) is an anti-MEV token launchpad for Solana. It makes fair launches and presales safe by default: private Jito bundles keep transactions out of the public mempool, Streamflow locks hold liquidity and team allocations, an Anchor PDA refund switch returns funds automatically if a presale misses its softcap, and an on-chain ticker registry rejects copycat tokens.

The current site is the pre-launch portal at launchsafeonsolana.com. Success before launch means filling the 10 Genesis Partner slots with credible established projects and building trust ahead of the mainnet launch window, **Q1 2028**, after a 60-day public testnet in Q3 / Q4 2027.

## Positioning

Safety is enforced by the contracts, not promised by the team. What LSOS claims that a typical bonding-curve or DEX presale cannot:

- Private Jito validator bundles: launch transactions never touch the public mempool.
- Four dedicated liquidity pools with an Automated Liquidity Engine (SOL, USDC, Base and BNB Chain), each with a flat 0.175% swap fee, against the 1%+ common elsewhere.
- Programmatic Streamflow locks: 70% of a presale raise goes into the pool with 100% of the LP locked permanently; 30% vests to the team over 3 months; team tokens locked for 1 year; every other allocation vesting.
- Non-custodial Anchor PDA refund switch when a softcap is missed.
- Anti-Clone Ticker Registry: name and ticker are written to an immutable PDA, and duplicates fail with `ERR_DUPLICATE_TICKER_COLLISION`.
- Genesis offer: the first 10 partners get a free "$7,500 Genesis SaaS Utility Suite" (custom web interface and staking dashboard, an on-chain P2E mini-game, a standalone Android Web3 app, a 48-hour GemRaiders banner and 24 hours trending on the LSOS DEX, a 24/7 Project Success Manager, plus the free liquidity engine, airdrop, burn and SOL Rent Claimer tools) with 0 SOL upfront platform cost.

## Operating Context

- Founders find LSOS through X (@LSOS2026), Telegram (t.me/lsoscommunity) and search ("Launch Safe on Solana", "LaunchSafeOnSolana", "LSOS").
- Genesis applications are not a web form: the application modal asks founders to email Contact@launchsafeonsolana.com with their project details.
- Investors are likely to compare LSOS with other Solana launchpads and DEX presales, so the site carries a comparison matrix, a safety checklist and a fee calculator.
- Inferred, not confirmed: since traffic comes mostly from X and Telegram links, many visitors are probably on phones. Treat mobile as a primary context.

## Capabilities and Constraints

- **Build status:** the Anchor programs, pools and integrations are in progress, and nothing is public on-chain yet. Everything the site describes is planned behaviour for mainnet, not shipped functionality. Copy must not imply a live product, live pools or real trading volume before launch.
- **Site stack (existing):** Next.js 15 (App Router), React 19, Tailwind 3, GSAP, lucide-react. One landing page (`src/app/page.tsx`) with sections: Hero (with HeroDiagram and LaunchWindow), BrandMarquee, ProtocolScroll (five scroll-driven scenes in ProtocolScenes), GenesisOffer, SafetyVerifier, FeeCalculator, ComparisonMatrix, Roadmap, FAQ and Footer, plus ApplicationModal. An older version sits in `legacy-static/`.
- **SEO is an active concern:** metadata, JSON-LD (Organization, WebSite, SoftwareApplication, FAQPage), robots, sitemap and manifest exist. The FAQ JSON-LD in `layout.tsx` must stay in sync with the visible FAQ.
- **Terms gate:** creators must tick a mandatory box accepting the LSOS Protocol Terms & Conditions and Security Standards before a contract can be initialized.
- **Genesis eligibility:** sister tokens or utility expansions of established projects with a verified active community only.
- **Roadmap (Master Roadmap V7, Dec 2026):** (1) Q1–Q3 2027 build completion; (2) Q3/Q4 2027 60-day public testnet and $500-per-critical-bug bounty; (3) December 2027 Switzerland meetings and Apex Vault Holdings registration in a Dubai Free Zone; (4) Q1 2028 mainnet, first 10 Genesis partners, paid $7,500 suite after them; (5) mid-2028 Dubai studio, Layer-1 development approved at 500 active projects; (6) 2029–2036, at 2,500 active projects: Layer-1, wallet, stablecoin, $LSOS (200,000,000 fixed supply) and the rename to Launch Safe On Systems; goal 15,000 projects. Team members are not shown on the site (user decision).
- **Fair launch (Dec 2026):** creator sets tokenomics, launch time and pool, then adds tokens plus at least $2,500 in the pool currency. Pool creation, the 1-year team token lock and vesting are automatic. 0% fee on funds for both launch types.
- **Presale rules (confirmed):** every presale runs for up to 60 days, for the first 10 Genesis partners and every project after them (changed Dec 2026 from an earlier 100-day cap for non-Genesis projects). Every presale has its softcap checked on day 7: if it has not been reached, the presale fails for lack of interest and the non-custodial refund button unlocks immediately.
- **Vesting (updated Dec 2026):** 70% of a presale raise enters the pool, with 100% of the LP locked forever; the other 30% of the raise vests to the team over 3 months, linear, on Streamflow. Team *tokens* are separate: locked for 1 full year on Streamflow; every other tokenomics allocation vests on Streamflow.
- **Launch protections (confirmed Dec 2026), shown in the "Seven protections" section:** automatic LP creation into the dedicated LSOS pool at launch (zero manual steps); automatic launch 24 hours after the hardcap is reached within the presale window; unsold presale tokens burned at pool creation; team tokens locked 1 year on Streamflow; all other allocations on Streamflow vesting; presale price equal to the initial launch price; 20% presale bonus tokens on a 4-week vesting schedule.
- **Platform fee (confirmed):** 1.5% of project tokens on fair launches, 7% on presales. These tokens are automatically locked for 1 full year on Streamflow, so LSOS can never dump on the chart.

## Brand Commitments

- Visual direction (chosen Dec 2026): a clean, dark Solana launchpad in the league of the big competitors, done very well. Motion and diagrams explain the mechanisms; the LSOS Tech font is used only for the wordmark, because it lacks many symbols.

- Name: **Launch Safe on Solana**, short form **LSOS**, also written **LaunchSafeOnSolana**. Domain: launchsafeonsolana.com. Handles: @LSOS2026 on X, t.me/lsoscommunity.
- Assets: logo mark `public/lsos-icon.png` and `public/lsos-svg-icon-acc.svg`, wordmark `public/lsos-text.png`, lockups `public/lsos with icon.png` and `public/lsos with icon-big.png` (1500×500 social card), custom display font `public/font/LSOS-Tech-Regular.(ttf|otf)`.
- Voice in the current copy: technical and assertive, naming mechanisms directly (Jito, Streamflow, Anchor PDA) instead of using vague safety words.

## Evidence on Hand

- Product facts only: mechanisms, fees, dates and the Genesis offer as listed above.
- `posters/` holds 21 WhatsApp-exported poster images (Nov 9, 2026) for social use.
- **There are no signed Genesis partners, no audits, no testimonials, no user counts and no on-chain metrics yet.** Never invent partners, logos, quotes, TVL, volume, audit badges or "trusted by" claims. Dollar values in the Genesis suite are LSOS's own valuations and should be presented that way.

## Product Principles

1. **Show the mechanism.** Every safety claim names the code that enforces it (Jito bundle, Streamflow escrow, PDA refund, ticker registry). A claim with nothing behind it does not ship.
2. **Planned is not live.** Before mainnet, describe protections as how the protocol will work, with the launch date visible. Overstating status costs the trust the product is built on.
3. **One page, two readers.** Founders need the offer and the next step. Investors need proof of the protections. Neither should have to dig for their answer.
4. **Consistent numbers.** Fees, caps, percentages and dates must match everywhere they appear, including the JSON-LD. Resolve any conflict before it ships.
5. **Low friction to apply.** Getting from interest to a Genesis application should take as few steps as possible.
