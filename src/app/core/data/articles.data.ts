import { Article, Author } from '../models/article.model';

const maya: Author = { slug: 'maya-okonkwo', name: 'Maya Okonkwo', role: 'Senior Editor, AI', bio: 'Maya covers applied AI systems and the infrastructure decisions behind them. Previously built ML pipelines at a logistics startup.' };
const daniel: Author = { slug: 'daniel-reyes', name: 'Daniel Reyes', role: 'Security Correspondent', bio: 'Daniel reports on application security, supply chain risk, and the tooling defenders actually use.' };
const priya: Author = { slug: 'priya-nair', name: 'Priya Nair', role: 'Data Systems Writer', bio: 'Priya writes about data infrastructure, pipelines, and the unglamorous work of keeping data trustworthy.' };
const tomas: Author = { slug: 'tomas-lindgren', name: 'Tomas Lindgren', role: 'Contributing Writer, AI', bio: 'Tomas focuses on model architecture, retrieval systems, and the gap between benchmark and production performance.' };
const amara: Author = { slug: 'amara-osei', name: 'Amara Osei', role: 'Security Architect, Contributor', bio: 'Amara is a practicing security architect who writes about identity, access, and zero trust in production environments.' };
const desk: Author = { slug: 'editorial-desk', name: 'Editorial Desk', role: 'Signal Staff', bio: 'Short dispatches compiled by the Signal editorial team.' };

const bodyFiller = (topic: string) => ([
  `The shift toward ${topic} has not happened all at once. It has arrived in increments small enough that most teams adopted pieces of it before anyone agreed to call it a trend, which is usually how the durable changes in this industry actually take hold.`,
  `What makes this moment different is not the technology itself but the operational maturity now surrounding it. Tooling that was experimental eighteen months ago is now shipping in production at companies that would have called it premature a year earlier.`,
  `Engineers closest to the work describe a familiar pattern: early excitement, a messy middle period full of half-working integrations, and then a quieter phase where the approach either becomes infrastructure or quietly disappears.`,
  `The teams getting the most value share a common trait. They treat the new approach as a tool with sharp edges rather than a replacement for judgment, and they instrument everything so that failure shows up as data rather than surprise.`,
  `None of this guarantees the pattern holds. But the early signal is strong enough that ignoring it now carries its own kind of risk, the risk of relearning lessons that other teams have already paid for.`,
]);

export const ARTICLES: Article[] = [
  {
    slug: 'agentic-pipelines-replacing-dashboard',
    title: 'Why Agentic Pipelines Are Quietly Replacing the Dashboard',
    dek: 'As teams hand more decisions to autonomous agents, the static dashboard is giving way to systems that act on what they see.',
    category: 'AI',
    author: maya,
    date: '2026-06-30',
    readMins: 8,
    figure: 'FIG. 01',
    imageUrl: 'https://picsum.photos/seed/agentic-pipelines-replacing-dashboard/1200/750',
    body: bodyFiller('agentic pipelines'),
    pullQuote: 'A dashboard tells you something changed. An agent decides what to do about it.',
    featured: true,
  },
  {
    slug: 'supply-chain-attacks-open-source-registries',
    title: 'Inside the New Wave of Supply-Chain Attacks on Open Source Registries',
    dek: 'Package-level compromises are up sharply this quarter. What changed, and what defenders are doing about it.',
    category: 'Security',
    author: daniel,
    date: '2026-06-29',
    readMins: 7,
    figure: 'FIG. 02',
    imageUrl: 'https://picsum.photos/seed/supply-chain-attacks-open-source-registries/1200/750',
    body: bodyFiller('supply-chain compromise'),
    featured: true,
  },
  {
    slug: 'vector-databases-awkward-teenage-years',
    title: 'Vector Databases Hit Their Awkward Teenage Years',
    dek: 'Adoption outpaced operational maturity. Teams are learning the hard lessons around indexing, drift, and cost at scale.',
    category: 'Data',
    author: priya,
    date: '2026-06-28',
    readMins: 6,
    figure: 'FIG. 03',
    imageUrl: 'https://picsum.photos/seed/vector-databases-awkward-teenage-years/1200/750',
    body: bodyFiller('vector search infrastructure'),
    featured: true,
  },
  {
    slug: 'cloud-providers-shared-eval-format',
    title: 'Three Major Cloud Providers Quietly Standardize on a Shared Eval Format',
    dek: 'A small but telling alignment that could make model benchmarking far less of a black box.',
    category: 'News',
    author: desk,
    date: '2026-06-27',
    readMins: 4,
    figure: 'FIG. 04',
    imageUrl: 'https://picsum.photos/seed/cloud-providers-shared-eval-format/1200/750',
    body: bodyFiller('shared evaluation standards'),
  },
  {
    slug: 'rag-gets-wrong-about-memory',
    title: 'What Retrieval-Augmented Generation Gets Wrong About Memory',
    dek: 'RAG was supposed to solve hallucination. Instead it surfaced a deeper question about what models should remember versus look up.',
    category: 'AI',
    author: tomas,
    date: '2026-06-26',
    readMins: 5,
    figure: 'FIG. 05',
    imageUrl: 'https://picsum.photos/seed/rag-gets-wrong-about-memory/1200/750',
    body: bodyFiller('retrieval-augmented generation'),
  },
  {
    slug: 'zero-trust-what-its-actually-for',
    title: "Zero Trust Was Never About Trust. Here's What It's Actually For",
    dek: 'A practical breakdown of the architecture pattern everyone cites and few implement correctly.',
    category: 'Security',
    author: amara,
    date: '2026-06-25',
    readMins: 6,
    figure: 'FIG. 06',
    imageUrl: 'https://picsum.photos/seed/zero-trust-what-its-actually-for/1200/750',
    body: bodyFiller('zero trust architecture'),
    pullQuote: 'Zero trust is not a product. It is an admission that the perimeter already failed.',
  },
  {
    slug: 'streaming-etl-eating-batch-pipelines',
    title: 'Streaming ETL Is Eating Batch Pipelines, One Use Case at a Time',
    dek: 'A field guide to deciding when real-time pipelines are worth the operational overhead, and when they are not.',
    category: 'Data',
    author: priya,
    date: '2026-06-24',
    readMins: 7,
    figure: 'FIG. 07',
    imageUrl: 'https://picsum.photos/seed/streaming-etl-eating-batch-pipelines/1200/750',
    body: bodyFiller('streaming ETL'),
  },
  {
    slug: 'code-review-copilots-compared',
    title: 'Six Code Review Copilots Compared on a Real 40K-Line Codebase',
    dek: 'We ran the same legacy Scala repo through six different review agents. The gaps were bigger than expected.',
    category: 'AI Tools',
    author: daniel,
    date: '2026-06-23',
    readMins: 9,
    figure: 'FIG. 08',
    imageUrl: 'https://picsum.photos/seed/code-review-copilots-compared/1200/750',
    body: bodyFiller('code review automation'),
  },
  {
    slug: 'model-disclosure-rules-converging',
    title: 'Regulators in Three Regions Are Converging on Model Disclosure Rules',
    dek: 'A side-by-side look at what is actually required versus what is still optional, region by region.',
    category: 'News',
    author: desk,
    date: '2026-06-22',
    readMins: 4,
    figure: 'FIG. 09',
    imageUrl: 'https://picsum.photos/seed/model-disclosure-rules-converging/1200/750',
    body: bodyFiller('AI disclosure regulation'),
  },
  {
    slug: 'fraud-rule-engines-event-sourcing',
    title: 'The Quiet Rise of Fraud Rule Engines Built on Event Sourcing',
    dek: 'Banks are rethinking rule authoring entirely, moving toward DSL-driven engines that can audit every decision after the fact.',
    category: 'Security',
    author: maya,
    date: '2026-06-21',
    readMins: 8,
    figure: 'FIG. 10',
    imageUrl: 'https://picsum.photos/seed/fraud-rule-engines-event-sourcing/1200/750',
    body: bodyFiller('event-sourced fraud detection'),
    pullQuote: 'An auditable rule engine is worth more than a fast one, until the day it has to be both.',
  },
  {
    slug: 'knowledge-graphs-need-more-than-data',
    title: 'Knowledge Graphs Are Back, Because Embeddings Alone Were Never Enough',
    dek: 'Pure vector retrieval struggles with relationships. Graph-augmented retrieval is filling the gap.',
    category: 'AI',
    author: tomas,
    date: '2026-06-20',
    readMins: 6,
    figure: 'FIG. 11',
    imageUrl: 'https://picsum.photos/seed/knowledge-graphs-need-more-than-data/1200/750',
    body: bodyFiller('knowledge graphs'),
  },
  {
    slug: 'data-cleaning-still-undervalued',
    title: 'Data Cleaning Is Still the Most Undervalued Job in the Pipeline',
    dek: 'Every team wants better models. Few want to pay for the unglamorous work that makes them possible.',
    category: 'Data',
    author: priya,
    date: '2026-06-19',
    readMins: 7,
    figure: 'FIG. 12',
    imageUrl: 'https://picsum.photos/seed/data-cleaning-still-undervalued/1200/750',
    body: bodyFiller('data quality and cleaning'),
  },
  {
    slug: 'cspm-explained',
    title: 'Cloud Security Posture Management, Explained for Engineers Who Skip the Marketing',
    dek: 'CSPM tools promise continuous compliance. Here is what they actually catch, and what they miss.',
    category: 'Security',
    author: amara,
    date: '2026-06-18',
    readMins: 6,
    figure: 'FIG. 13',
    imageUrl: 'https://picsum.photos/seed/cspm-explained/1200/750',
    body: bodyFiller('cloud security posture management'),
  },
  {
    slug: 'ai-copilots-for-business',
    title: 'AI Copilots for Business: What Actually Changes on the Org Chart',
    dek: 'Beyond the productivity claims, copilots are quietly reshaping who reviews what, and who is accountable when it is wrong.',
    category: 'AI',
    author: maya,
    date: '2026-06-17',
    readMins: 5,
    figure: 'FIG. 14',
    imageUrl: 'https://picsum.photos/seed/ai-copilots-for-business/1200/750',
    body: bodyFiller('enterprise AI copilots'),
  },
  {
    slug: 'mcp-explained',
    title: 'Model Context Protocol, Explained: How Agents Actually Connect to Tools',
    dek: 'MCP is becoming the default way agents reach external systems. Here is what it solves and where it still breaks.',
    category: 'AI Tools',
    author: tomas,
    date: '2026-06-16',
    readMins: 7,
    figure: 'FIG. 15',
    imageUrl: 'https://picsum.photos/seed/mcp-explained/1200/750',
    body: bodyFiller('the model context protocol'),
  },
  {
    slug: 'securing-agentic-mcp-integrations',
    title: 'Securing AI Agents and MCP Integrations: What Defenders Are Missing',
    dek: 'Agentic workflows expand the attack surface in ways most security teams have not yet mapped.',
    category: 'Security',
    author: daniel,
    date: '2026-06-15',
    readMins: 7,
    figure: 'FIG. 16',
    imageUrl: 'https://picsum.photos/seed/securing-agentic-mcp-integrations/1200/750',
    body: bodyFiller('agent and MCP security'),
  },
  {
    slug: 'supply-chain-security-best-practices',
    title: 'Supply Chain Security: A Practical Checklist for Engineering Teams',
    dek: 'Most breaches in this category trace back to a small set of preventable gaps. Here is the short list worth fixing first.',
    category: 'Security',
    author: amara,
    date: '2026-06-14',
    readMins: 6,
    figure: 'FIG. 17',
    imageUrl: 'https://picsum.photos/seed/supply-chain-security-best-practices/1200/750',
    body: bodyFiller('supply chain security practices'),
  },
  {
    slug: 'data-privacy-in-ai-systems',
    title: 'Data Privacy in AI Systems: The Questions Worth Asking Before You Ship',
    dek: 'Privacy reviews often arrive too late to change anything. A guide to asking the right questions earlier.',
    category: 'Data',
    author: priya,
    date: '2026-06-13',
    readMins: 6,
    figure: 'FIG. 18',
    imageUrl: 'https://picsum.photos/seed/data-privacy-in-ai-systems/1200/750',
    body: bodyFiller('AI data privacy'),
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find(a => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return ARTICLES.filter(a => a.category === category);
}

export function getRelatedArticles(article: Article, count = 3): Article[] {
  return ARTICLES
    .filter(a => a.slug !== article.slug && a.category === article.category)
    .slice(0, count)
    .concat(ARTICLES.filter(a => a.slug !== article.slug && a.category !== article.category))
    .slice(0, count);
}

export function getLatestArticles(count: number, excludeSlugs: string[] = []): Article[] {
  return ARTICLES.filter(a => !excludeSlugs.includes(a.slug)).slice(0, count);
}
