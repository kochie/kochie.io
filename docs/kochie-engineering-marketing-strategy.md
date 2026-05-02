# Kochie Engineering — Marketing Strategy

A six-month plan to turn `blog.kochie.io` from a stalled side project into a thought-leadership platform that earns 1,000 newsletter subscribers, a Hacker News front page, and inbound for podcasts and speaking.

---

## The current situation, honestly

You have thirteen posts. The good ones (Halo physics, Disrupting the Banks, S3 file limits, contact tracing on CDK) are genuinely interesting and hold up — the kind of thing that, if surfaced today, would do well on HN. The problem isn't quality. It's that nothing's compounding. No regular cadence, no email list capturing the people who do show up, no distribution playbook, and no clear positioning a stranger can describe in one sentence after landing on the homepage.

Your stated edge — "startup and enterprise, EE plus software, analytical and contrarian" — is a real moat, but it's invisible right now. The site reads as a personal blog with assorted topics. We need to make it read as a point of view.

## Positioning

Pick one sentence and hammer it everywhere — site bio, newsletter sign-up copy, every social profile, every conference pitch.

> **Robert Koch — engineer building real systems in startups and enterprise. Contrarian takes on cloud, AI, and the way technology bends life around it.**

That's the positioning. Whether you tweak the wording matters less than committing to it. Right now the homepage tagline ("My blog about software engineering, programming, and technology. I write about stuff I see around the internet") could describe ten thousand blogs. The above couldn't.

## Content pillars

Four pillars, ordered by strategic weight. Every post should slot into one of them; if it doesn't, write it on Substack-as-side or skip it.

**Pillar 1 — Cloud & systems engineering, deeper than everyone else goes.** Your existing AWS/CDK/Lambda content is the foundation. The genre is well-trafficked but most posts are 800-word "how I did X." Yours go to first principles ("how many files can S3 actually hold," "what happens when a Lambda recurses") and that's the moat. Searchable, long-tail SEO value, and the posts age well.

**Pillar 2 — AI in real engineering practice.** This is the pillar with the most upside in 2026 and the one your blog currently has zero of. Not hype, not "ChatGPT changed my life." Builder POV: what breaks when you put LLMs in production, what enterprise AI procurement actually looks like, what an engineer who has shipped both startup and enterprise systems sees that the LinkedIn AI thinkfluencer crowd misses. This is your fastest path to HN and to retweets from larger accounts because the supply of grounded technical AI commentary is still much smaller than demand.

**Pillar 3 — Contrarian engineering essays.** Your "Never, Ever Make Recursive Lambda Calls" post is the genre seed. Expand it. "Stop using X." "Why your team's Y practice is broken." "The case against Z." These are the shareable posts — they get quote-tweeted, they hit r/programming, they put your name in conversation. One per month, minimum.

**Pillar 4 — Tech-meets-life curiosities.** This is your secret weapon. Halo physics. Redesigning city flags. "How fast does a halo need to spin to generate its own gravity?" These posts make people remember you, get shared by audiences that don't normally read engineering blogs, and signal that you're not just another cloud-cost-optimization Twitter account. Keep one in the rotation every quarter.

## Topic cluster map

Each pillar gets a hub post (the definitive piece) and spokes (deeper sub-topics that link back). Most live under `/articles` already — internal linking is the cheap win.

```
Cloud & systems
├── Hub: "Building production systems on AWS — the patterns that actually matter"
├── S3 file limits (existing)
├── Lambda recursion (existing)
├── HPC with Step Functions (existing)
└── New spokes: cold start economics, IAM as a graph problem,
                cost attribution at scale, multi-region failure modes

AI in real engineering
├── Hub: "What enterprises actually buy when they buy AI"
├── New spokes: LLM cost models from a CFO's angle,
                why AI agent demos lie, the eval gap nobody talks about,
                building retrieval that survives contact with users,
                what an EE background tells you about LLM determinism

Contrarian engineering
├── Lambda recursion (existing — anchor)
├── New spokes: stop using microservices for two-person teams,
                the case against monorepos at scale,
                most "platform engineering" is rebranded sysadmin,
                why you don't need a vector database

Tech & life crossovers
├── Halo physics (existing)
├── Redesigning city flags (existing)
├── New spokes: the math of public transit headways,
                why every elevator algorithm is wrong,
                the bandwidth of a postal van full of SD cards (revisited)
```

## Channel strategy

You picked SEO, social, communities, and email. Here's how each pulls weight.

### SEO — the slow compounder

Your existing technical posts already attract long-tail search. You're not going to outrank AWS docs, but you can rank for the questions AWS docs don't answer ("how many files can S3 actually hold," "why is my Lambda recursing forever"). For new content, lead every cloud/systems post with the literal question someone would Google. Add a TL;DR answer in the first 100 words — that wins both Google featured snippets and AI overview citations.

The AI-search angle matters more than traditional SEO going forward. ChatGPT, Claude, and Perplexity are increasingly where engineers look up problems. To get cited: write in clean question/answer structure, use definitive language ("the answer is X because Y"), include code blocks and data, and make sure your name and bio are consistent across the site, GitHub, LinkedIn, and the bylines. Entity consistency is what makes LLMs confident citing you.

One technical fix: your homepage tagline doesn't include your name in a crawlable position above the fold. "Kochie Engineering" is a brand only you know. Add "Robert Koch — engineering essays on cloud, AI, and systems" as the visible H1 or near-hero text. This helps both human readers and AI models pattern-match you to a person.

### Social — the distribution layer

You have Twitter/X, Bluesky, LinkedIn, Mastodon, GitHub. Don't try to win all of them. Pick two to actually work.

**Recommendation: X primary, LinkedIn secondary.** X is where engineering Twitter still lives, where HN crowd hangs out, and where the kind of retweet-from-an-influencer outcome you want actually happens. LinkedIn is where conference organizers and podcast bookers find you.

For X: every post you publish gets a thread the same day. Hook → 3-5 tweets condensing the most provocative claim → final tweet linking the post. Between posts, share one observation a day from your day job (sanitized) — small, opinionated, declarative. The accounts that grow are the ones that show up daily with strong takes, not the ones that share the same blog post seven times.

For LinkedIn: take the strongest 200-300 words from each blog post, paste it as a native post (LinkedIn punishes external links — put the link in comments), and write a one-line "I wrote about X — link below" at the top. Post once per blog drop, no more.

Cross-post to Bluesky and Mastodon as a no-effort secondary — same threads, copy-pasted. They're the right communities for you and the cost is zero.

### Communities — where one post can change everything

This is where HN front page and the influencer retweet actually happen. The trick is contributing first, posting your stuff sparingly.

**Hacker News.** Submit your best contrarian or analytical post — not a tutorial. Posts that work on HN: surprising data, principled arguments, behind-the-scenes engineering, contrarian takes on consensus tech. Best time: Tuesday or Wednesday, 8-10am Pacific. Title matters more than the post — keep it descriptive, no clickbait, no emoji. Don't ask friends to upvote (HN detects this and will shadow-ban you). Aim for one HN submission a quarter from your strongest post; submit your weaker posts to Lobste.rs, where the bar is lower.

**Reddit.** r/aws, r/ExperiencedDevs, r/programming, r/devops. Read each subreddit's rules before posting (most ban self-promotion). The pattern that works: post the link with a comment that summarizes the most controversial claim and invites disagreement. Don't drop and run — be in the comments for the first 6 hours.

**Discord and Slack communities.** Pick two relevant ones (AWS Community, Rands Leadership, MLOps Community, AI Engineer Slack are all candidates). Lurk for two weeks. Then start contributing answers in #help or #discussion channels. Once people know your name, occasional links to your posts feel like sharing, not spam.

### Email — the moat

This is the most under-leveraged thing on your blog and the highest-ROI fix. You wrote a post in 2021 about adding Revue to your site. Revue is dead. There is currently no visible newsletter sign-up on `blog.kochie.io`. Every reader you bring in via the channels above leaves and you have no way to bring them back.

**Action item, this week:** Add a newsletter signup using Buttondown or beehiiv (both have generous free tiers, beehiiv is slightly better for growth). Put the form in three places: a non-intrusive top banner, after the first paragraph of every post, and in the footer.

Sequence:
- Welcome email: who you are, why you write, links to your three best existing posts. Sets the contract.
- Bi-weekly cadence matching your publishing cadence: "Here's the new post. Here's one thing I read this fortnight that changed how I think about X. Here's a question I'm wrestling with — reply if you have a take." The reply prompt is what builds the relationship and gets you to "podcasts invite me" territory.
- Quarterly: "What are you working on?" — single-question email. The replies are where future post ideas come from.

To get to 1,000 subs, you need roughly 30k-50k cumulative blog readers over six months at a 2-3% conversion rate, or fewer if your sign-up form is good. One HN front-page hit alone can add 200-500 subs.

## The 90-day execution plan

The first 90 days are about establishing cadence and shipping the highest-leverage posts. Bi-weekly publishing means six posts.

**Week 1.** Set up Buttondown/beehiiv. Update positioning copy. Refresh the homepage tagline. Write the welcome email. Add sign-up forms to the site.

**Week 2 — Post 1 (Pillar 3, contrarian).** Working title: *"Stop building agents — most of what you want is a workflow."* This is the highest-leverage post you could publish right now. AI agent hype is at peak, engineering pushback is starting, your contrarian voice fits perfectly. HN-able. Submit to HN Wednesday 9am PT. Cross-post a thread on X.

**Week 4 — Post 2 (Pillar 1, cloud deep dive).** Working title: *"What I learned auditing $X million in AWS spend."* Numbers in titles work. SEO compounds for years. Pull from real experience without naming companies.

**Week 6 — Post 3 (Pillar 2, AI in practice).** Working title: *"The eval gap — why your LLM works in demo and dies in production."* This is in the white space between AI thinkfluencers and academic ML papers. Engineers building real things will share it.

**Week 8 — Post 4 (Pillar 4, life crossover).** Working title: *"How much would it cost to send a postal van of SD cards faster than your fibre line?"* (Revisit the classic Tanenbaum thought experiment with 2026 numbers.) Shareable, fun, signals range. Good for Twitter/Bluesky virality.

**Week 10 — Post 5 (Pillar 1, cloud deep dive).** Working title: *"IAM is a graph problem and you're solving it like a list."* Strong contrarian framing, technical depth, plays to your EE-systems-thinking edge.

**Week 12 — Post 6 (Pillar 3, contrarian, big swing).** Working title: *"You probably don't need a vector database."* Submit to HN. By now you should have ~200-400 subs and a small social following — the post will land harder than post 1 did.

For each post: publish Tuesday morning, X thread same day, LinkedIn excerpt next morning, send to newsletter the morning after. Submit one of the three contrarian posts (1, 5, or 6) to HN. Drop relevant ones into Reddit and Lobste.rs.

## Months 4-6 — compounding

By month four you should have data: which posts converted to subs, which got shared, which earned backlinks. Double down on whichever pillar is producing. Start saying yes to podcasts that invite you (the inbound starts when you have ~500 subs and a few HN hits). Pitch yourself onto two podcasts you'd want to be on — be specific about the angle you'd bring.

Around month five, do one **expert roundup post** ("I asked 20 staff engineers what they wish junior engineers knew about cloud costs"). These have built-in distribution because every contributor shares it. Use it to add ~100 subs in a week.

By month six, the goal isn't just 1,000 subs — it's that the system works without you thinking about it. You publish, the threads go out, the newsletter goes out, the readers compound, and the inbound starts.

## What success looks like at 6 months

A realistic version of your stated goals: 800-1,200 newsletter subscribers, one HN front-page hit (top 30, not necessarily top 5 — top 5 is luck, top 30 is repeatable), two podcast appearances, and a position where you're recognizable enough in your niche that a tweet from someone with 50k+ followers occasionally pulls a hundred new readers.

What you will not do: build a Twitter following of 100k, beat AWS docs on SEO, or become an overnight sensation. The strategy is compounding, not viral.

## What to start with this week

Three things, in order:

1. Set up a newsletter (Buttondown or beehiiv) and add the sign-up forms to the site. This unblocks everything else.
2. Write Post 1 — the agents-vs-workflows piece. It's the highest-EV first post given current AI discourse.
3. Update the homepage positioning line and your X/LinkedIn bios to match. Consistency across surfaces is what makes the strategy compound.

Everything else can wait until those three are done.
