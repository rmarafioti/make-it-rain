// Every article, newest first: what the lists, search engines and the article's own page need. The full
// texts are in articles/<slug>.md, which only the article's page reads, when the site is built.
//
// - slug: the last part of the article's address, the same as on the old site.
// - title: the article's own heading.
// - seoTitle and description: for search engines, word for word from the old site. The Sales Insights
//   page shows the description too.
// - summary: what the landing page shows, where the old home page's preview differs from the
//   description.
export const TOPICS = [
  "Selling AI",
  "Stalled deals",
  "Meetings and next steps",
  "Coaching and founders",
  "Champions and business cases",
];

// The three articles on the landing page, in order.
export const FEATURED_SLUGS = [
  "how-to-quantify-the-cost-of-inaction-without-making-up-the-math",
  "why-enterprise-deals-go-quiet",
  "when-to-bring-in-a-sales-coach",
];

export const ARTICLES = [
  {
    slug: "when-deals-go-quiet-how-to-turn-stalled-sales-opportunities-into-revenue",
    title:
      "When Deals Go Quiet: How to Turn Stalled Sales Opportunities into Revenue",
    seoTitle:
      "How to Turn Stalled B2B Sales Deals into Revenue | Mark Phinick. Value-Based B2B Sales Coach",
    description:
      "Buyer interest isn’t the same as a decision to buy. Learn how B2B founders and sellers can reactivate stalled deals, equip their champions to make the business case internally, and convert existing pipeline into revenue.",
    published: "2026-12-20",
    topic: "Stalled deals",
  },
  {
    slug: "selling-agentic-ai-when-does-the-cost-of-inaction-exceed-the-cost-of-change",
    title:
      "Selling AI: When Does the Cost of Inaction Exceed the Cost of Change?",
    seoTitle: "Selling Agentic AI: Build a Business Case Buyers Can Approve",
    description:
      "Learn how to quantify agentic AI’s financial impact, compare the cost of inaction with change, and equip champions to defend an investment with Mark Phinick.",
    published: "2026-10-12",
    topic: "Selling AI",
  },
  {
    slug: "with-ai-the-tech-is-different-the-challenges-of-selling-it-are-not",
    title:
      "With AI, The Tech Is Different. The Challenges of Selling It Are Not.",
    seoTitle: "AI Sales: Turning Great Technology Into Enterprise Revenue",
    description:
      "Why AI deals stall even when the technology works. Mark Phinick explains how AI founders can strengthen the business case, reduce vendor risk, and help enterprise buyers make a decision.",
    published: "2026-10-06",
    topic: "Selling AI",
  },
  {
    slug: "the-best-founders-know-what-they-dont-know",
    title: "The Best Founders Know What They Don’t Know",
    seoTitle: "The Best Founders Know What They Don’t Know | Mark Phinick",
    description:
      "Great founders don’t need every answer. They need the judgment to recognize costly blind spots and know when someone with more repetitions can help.",
    published: "2026-08-20",
    topic: "Coaching and founders",
  },
  {
    slug: "a-buying-signal-is-a-reason-to-investigate-not-a-reason-to-call",
    title: "A Buying Signal Is a Reason to Investigate, Not a Reason to Call",
    seoTitle:
      "A Buying Signal Is a Reason to Investigate, Not a Reason to Call | Mark Phinick",
    description:
      "A leadership change, acquisition, earnings-call comment, or strategic initiative may be worth investigating. But a signal isn’t a sales opportunity until you understand what changed, the business consequence, and who owns it.",
    published: "2026-08-11",
    topic: "Meetings and next steps",
  },
  {
    slug: "if-buyers-already-know-what-you-sell-your-first-meeting-has-to-change",
    title:
      "If Buyers Already Know What You Sell, Your First Meeting Has to Change",
    seoTitle:
      "If Buyers Already Know What You Sell, Your First Meeting Has to Change",
    description:
      "Buyers can research your product before meeting sales. The first meeting should test assumptions, quantify impact, and help the customer make a better decision.",
    published: "2026-08-11",
    topic: "Meetings and next steps",
  },
  {
    slug: "prove-ai-business-value-before-expansion",
    title: "Your AI Pilot Is Working. Can Your Champion Prove It?",
    seoTitle: "How to Prove AI Business Value Before Expansion | Mark Phinick",
    description:
      "AI founders and sellers can help champions move beyond adoption metrics, prove workflow and business impact, and defend purchase, renewal or expansion.",
    published: "2026-08-06",
    topic: "Selling AI",
  },
  {
    slug: "how-one-deal-can-change-a-company",
    title: "How One Deal Can Change A Company",
    seoTitle: "How One Deal Can Change A Company | Mark Phinick",
    description:
      "Four stories show how consequential deals created value beyond contract revenue by triggering investment, extending runway, improving conversion, and reducing commercial risk.",
    published: "2026-08-01",
    topic: "Coaching and founders",
  },
  {
    slug: "how-to-help-your-champion-get-executive-approval",
    title: "How to Help Your Champion Get Executive Approval",
    seoTitle: "Help Your Champion Get Executive Approval | Mark Phinick",
    description:
      "Help your champion carry a customer-owned investment recommendation executives can evaluate and fund.",
    published: "2026-08-01",
    topic: "Champions and business cases",
  },
  {
    slug: "why-a-mutual-go-live-plan-should-start-before-the-contract-is-signed",
    title:
      "Why a Mutual Go-Live Plan Should Start Before the Contract Is Signed",
    seoTitle: "Mutual Go-Live Plan Before Signing | Mark Phinick",
    description:
      "Learn why B2B sellers should build a Mutual Go-Live Plan with buyers before contract signing to reduce execution risk and improve decision confidence.",
    published: "2026-07-31",
    topic: "Meetings and next steps",
  },
  {
    slug: "should-this-stalled-deal-stay-in-the-forecast",
    title: "Should This Stalled Deal Stay in the Forecast?",
    seoTitle: "Stalled B2B Deal Forecast Test | Mark Phinick",
    description:
      "A stalled deal may still close someday. Forecast inclusion should depend on customer-owned decision evidence and a supported path to a decision within the forecast period.",
    published: "2026-07-31",
    topic: "Stalled deals",
  },
  {
    slug: "how-to-quantify-the-cost-of-inaction-without-making-up-the-math",
    title: "How to Quantify the Cost of Inaction Without Making Up the Math",
    seoTitle: "Quantify the Cost of Inaction | Mark Phinick",
    description:
      "Learn how to quantify the cost of inaction using customer-supported revenue, cost, risk, and performance assumptions without inventing false precision.",
    summary:
      "The cost of waiting can create urgency, but only when the customer believes the math. This framework uses customer-supported assumptions, defensible ranges, and clear validation gaps.",
    published: "2026-07-30",
    topic: "Champions and business cases",
  },
  {
    slug: "how-to-prepare-for-an-executive-meeting-with-ai",
    title: "How To Prepare For An Executive Meeting with AI",
    seoTitle: "How to Prepare for Executive Meetings With AI | Mark Phinick",
    description:
      "Use AI to research a company and executive, separate verified facts from assumptions, and prepare for a more relevant B2B sales conversation.",
    published: "2026-07-16",
    topic: "Meetings and next steps",
  },
  {
    slug: "why-enterprise-deals-go-quiet",
    title: "Why Enterprise Deals Go Quiet",
    seoTitle:
      "Why Enterprise Deals Go Quiet | Mark Phinick | Let’s Make It Rain",
    description:
      "Mark Phinick explains why enterprise deals go quiet, how to distinguish internal progress from a fading opportunity, and what sellers should learn before following up again.",
    published: "2026-07-12",
    topic: "Stalled deals",
  },
  {
    slug: "were-interested-isnt-the-same-as-were-ready",
    title: "“We’re Interested” Isn’t the Same as “We’re Ready.”",
    seoTitle: "Enterprise AI Interest vs Decision Readiness | Mark Phinick",
    description:
      "Enterprise AI buyers can be interested without being ready to buy. Learn how to recognize the difference between engagement and decision readiness inside live AI opportunities.",
    published: "2026-07-11",
    topic: "Stalled deals",
  },
  {
    slug: "enterprise-ai-buyers-arent-just-choosing-the-best-ai-theyre-choosing-the-provider-they-believe-they-can-succeed-with",
    title:
      "Enterprise AI Buyers Aren’t Just Choosing the Best AI. They’re Choosing the Provider They Believe They Can Succeed With.",
    seoTitle: "Enterprise AI Buyers Choose Providers They Trust | Mark Phinick",
    description:
      "Enterprise AI buyers evaluate more than technology. They also assess whether a provider can support integration, adoption, governance, workflow change, and business results.",
    published: "2026-07-10",
    topic: "Selling AI",
  },
  {
    slug: "enterprise-ai-roi-depends-on-the-assumptions-behind-the-math",
    title: "Enterprise AI ROI Depends on the Assumptions Behind the Math",
    seoTitle: "Enterprise AI ROI Depends on the Assumptions | Mark Phinick",
    description:
      "Enterprise AI ROI is only as credible as the assumptions behind it. Learn how adoption, data, implementation, measurement, and ownership shape whether the projected value is believable.",
    published: "2026-07-09",
    topic: "Selling AI",
  },
  {
    slug: "ai-will-save-time-isnt-much-of-a-business-case",
    title: "“AI Will Save Time” Isn’t Much of a Business Case",
    seoTitle: "AI Time Savings Aren’t a Business Case | Mark Phinick",
    description:
      "Saving time alone rarely justifies an enterprise AI investment. Learn how to connect efficiency to measurable business outcomes that executives will fund.",
    published: "2026-07-08",
    topic: "Selling AI",
  },
  {
    slug: "your-ai-pilot-worked-why-hasnt-the-customer-funded-deployment",
    title: "Your AI Pilot Worked. Why Hasn’t the Customer Funded Deployment?",
    seoTitle:
      "Your AI Pilot Worked. Why Hasn't the Customer Funded Deployment?",
    description:
      "A successful AI pilot proves the technology works. It doesn't necessarily prove the organization is ready to fund, deploy, govern, and own the change. Learn why many enterprise AI pilots stall before production.",
    published: "2026-07-07",
    topic: "Selling AI",
  },
  {
    slug: "enterprise-deal-coaching-isnt-about-company-size-its-about-decision-compexity",
    title:
      "Enterprise Deal Coaching Isn’t About Company Size. It’s About Decision Complexity.",
    seoTitle: "Enterprise Deal Coaching and Decision Complexity | Mark Phinick",
    description:
      "Mark Phinick explains why enterprise deal coaching is about the complexity of reaching a funded B2B decision, not the size of the company.",
    published: "2026-07-06",
    topic: "Coaching and founders",
  },
  {
    slug: "enterprise-ai-buyers-are-asking-different-questions-than-they-were-a-year-ago",
    title:
      "Enterprise AI Buyers Are Asking Different Questions Than They Were a Year Ago",
    seoTitle:
      "Enterprise AI Buyers Are Asking Different Questions Than They Were a Year Ago",
    description:
      "Enterprise AI deals can pass the technical test and still stall because the customer hasn't completed the business decision. A successful pilot proves the technology works. It doesn't prove the organization is ready to fund, deploy, and own the change.",
    published: "2026-07-05",
    topic: "Selling AI",
  },
  {
    slug: "why-cfo-scrutiny-is-rising-in-enterprise-ai-deals",
    title: "Why CFO Scrutiny Is Rising in Enterprise AI Deals",
    seoTitle: "Why CFO Scrutiny Is Rising in Enterprise AI Deals",
    description:
      "AI pilots may prove the technology works without proving it should scale. Learn what founders and enterprise AI sellers should expect from finance.",
    published: "2026-07-04",
    topic: "Selling AI",
  },
  {
    slug: "when-to-bring-in-a-sales-coach",
    title: "When to Bring a Deal Coach Into a Live Opportunity",
    seoTitle: "When to Bring a Sales Coach Into an Enterprise Deal",
    description:
      "Five signs an enterprise opportunity needs live deal coaching, from a weak business case and underprepared champion to an unreliable forecast.",
    summary:
      "Five signs that live enterprise deal coaching may help uncover risk, strengthen the business case, equip the champion, improve forecast accuracy, and move a customer decision forward.",
    published: "2026-07-03",
    topic: "Coaching and founders",
  },
  {
    slug: "sales-training-stalled-enterprise-deal",
    title: "Why Sales Kickoff Training Doesn’t Fix Stalled Deals",
    seoTitle: "Why Sales Training Doesn’t Fix Stalled Enterprise Deals",
    description:
      "Sales training builds skills. Live deal coaching helps sellers apply judgment inside stalled enterprise deals, strengthen the business case, equip champions, and move decisions forward.",
    published: "2026-07-02",
    topic: "Coaching and founders",
  },
  {
    slug: "your-champion-isnt-selling-your-product-theyre-selling-the-decision",
    title:
      "Your Champion Isn't Selling Your Product. They're Selling the Decision.",
    seoTitle:
      "Your Champion Isn't Selling Your Product. They're Selling the Decision. | Mark Phinick | Let's Make It Rain",
    description:
      "Learn how to equip your champion to defend the business case, build executive support and help the customer reach a buying decision when you’re not in the room.",
    published: "2026-07-01",
    topic: "Champions and business cases",
  },
];
