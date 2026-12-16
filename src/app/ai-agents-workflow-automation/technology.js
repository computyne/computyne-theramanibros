export default [
{title:"Workflow orchestration platforms",rows:[
        {
            platform: 'n8n',
            bestFor: 'Technical teams, self-hosted enterprise',
            keyCapability: 'Open-source, 400+ nodes, built-in AI Agent node with LLM reasoning. Self-hosted for GDPR and HIPAA compliance.',
            useCase: 'Complex multi-branch workflows, data pipeline automation, on-premise deployments, agentic task automation'
        },
        {
            platform: 'Make (Integromat)',
            bestFor: 'Mid-market ops teams, branching logic',
            keyCapability: 'Visual scenario builder, powerful data transforms, MCP server support, cost-efficient at high volume.',
            useCase: 'Approval workflows, data enrichment pipelines, CRM sync automation, cross-department orchestration'
        },
        {
            platform: 'Zapier',
            bestFor: 'Non-technical teams, rapid no-code builds',
            keyCapability: '8,000+ app integrations, AI Orchestration and Agents add-on, MCP support, fastest time-to-automation.',
            useCase: 'Marketing automation, sales triggers, CRM and email connections, quick-win process automation'
        },
        {
            platform: 'Power Automate',
            bestFor: 'Microsoft 365 enterprise shops',
            keyCapability: 'Deep MS ecosystem: SharePoint, Teams, Dynamics. Desktop RPA flows for legacy software.',
            useCase: 'Legacy system automation, SharePoint document workflows, Teams approval chains, Dynamics CRM flows'
        },
        {
            platform: 'Pipedream',
            bestFor: 'Developer-first serverless automation',
            keyCapability: 'Code-first with Node.js, Python, Go. Low-latency serverless runtime, pre-built API triggers.',
            useCase: 'Webhook-triggered automation, API event processing, CI/CD trigger pipelines'
        },
        {
            platform: 'Pabbly Connect',
            bestFor: 'SMB and budget-conscious teams',
            keyCapability: 'Flat-rate pricing, 1,000+ connectors, no per-task charges.',
            useCase: 'Budget automation for SMBs, Shopify and eCommerce workflows, email marketing automation'
        },
        {
            platform: 'Activepieces',
            bestFor: 'Privacy-first, self-hosted alternative',
            keyCapability: 'Open-source, air-gapped deployment, growing integration library.',
            useCase: 'Regulated sector automation, on-premise integrations, organisations with strict data residency'
        }
    ]},
{title:"Agentic AI frameworks",rows:[
        {
            platform: 'Claude Code (Anthropic)',
            bestFor: 'Agentic coding and automation',
            keyCapability: 'Reads entire codebases, multi-file editing, CLI and IDE, multi-agent spawning, MCP-connected, CI/CD integration. Stripe deployed across 1,370 engineers.',
            useCase: 'Developer workflow automation, automated code review, CI/CD pipeline agents, documentation automation'
        },
        {
            platform: 'LangChain / LangGraph',
            bestFor: 'Open-source orchestration',
            keyCapability: 'LLM chains, tool use, stateful multi-agent graphs, RAG pipelines. 70 AI-specific nodes in n8n integration.',
            useCase: 'Complex reasoning agents, stateful multi-step workflows, RAG system builds, agent memory management'
        },
        {
            platform: 'CrewAI',
            bestFor: 'Multi-agent collaboration',
            keyCapability: 'Role-based agent crews with defined tasks, sequential and parallel execution, built-in observability.',
            useCase: 'Research and analysis crews, content production agents, multi-role business process automation'
        },
        {
            platform: 'AutoGen (Microsoft)',
            bestFor: 'Conversation-driven multi-agent',
            keyCapability: 'Agents communicate to solve tasks, code execution, human-in-loop integration.',
            useCase: 'Research automation, software engineering agents, complex problem-solving workflows'
        },
        {
            platform: 'Relevance AI',
            bestFor: 'No-code agent builder for ops',
            keyCapability: 'AI teammates without code, Salesforce, HubSpot, Airtable, Slack connectors. LLM-agnostic.',
            useCase: 'Operations automation for non-technical teams, sales and support agent builds'
        },
        {
            platform: 'Vellum AI',
            bestFor: 'AI-native agent and LLM ops',
            keyCapability: 'Natural language agent building, evals, versioning, tracing. Cloud, VPC, or on-prem deployment.',
            useCase: 'Production LLM app management, agent performance evaluation, enterprise AI ops'
        }
    ]},
{title:"MCP connections",rows:[
        {
            category: 'CRM and Sales',
            tools: 'Salesforce, HubSpot, Pipedrive, Apollo',
            actions: 'Read and update contacts, log activities, qualify and route leads, create opportunities automatically'
        },
        {
            category: 'Communication',
            tools: 'Slack, Microsoft Teams, Gmail, Outlook, Discord',
            actions: 'Send notifications, draft emails, read messages, create channels, trigger comms from workflow events'
        },
        {
            category: 'Project Management',
            tools: 'Jira, Linear, Asana, Notion, ClickUp, Trello',
            actions: 'Create tickets, update statuses, assign tasks, generate sprint summaries, track blockers'
        },
        {
            category: 'Documents and Files',
            tools: 'Google Drive, SharePoint, Confluence, Dropbox, OneDrive',
            actions: 'Read documents, generate files, search knowledge bases, maintain and update documentation'
        },
        {
            category: 'Developer Tools',
            tools: 'GitHub, GitLab, Sentry, Sourcegraph, Replit, Cursor',
            actions: 'Review PRs, triage issues, analyse CI failures, generate code, monitor deployment pipelines'
        },
        {
            category: 'Databases',
            tools: 'PostgreSQL, MySQL, MongoDB, Redis, BigQuery, Snowflake',
            actions: 'Query in natural language, update records, generate reports from live data'
        },
        {
            category: 'eCommerce',
            tools: 'Shopify, WooCommerce, Magento, custom catalogue APIs',
            actions: 'Update listings, monitor competitor pricing, process orders, handle inventory alerts'
        },
        {
            category: 'Finance and Accounting',
            tools: 'QuickBooks, Xero, Stripe, NetSuite, Sage',
            actions: 'Process invoices, reconcile accounts, flag anomalies, generate financial summaries'
        },
        {
            category: 'HR and People Ops',
            tools: 'BambooHR, Workday, Greenhouse, Lever, Rippling',
            actions: 'Screen CVs, schedule interviews, manage onboarding tasks, update employee records'
        },
        {
            category: 'Marketing and Analytics',
            tools: 'HubSpot Marketing, Mailchimp, Google Analytics, Semrush',
            actions: 'Pull campaign data, draft content briefs, update lead scores, generate performance reports'
        },
        {
            category: 'Custom Internal Systems',
            tools: 'Proprietary databases, legacy APIs, internal tools',
            actions: 'Computyne builds bespoke MCP servers for any client-specific data source or internal system'
        }
    ]},
{title:"Enterprise MCP benefits",rows:[
        {
            benefit: 'Write the server once',
            description: 'every MCP-compatible AI model (Claude, GPT-4o, Gemini, any future model) can use it'
        },
        {
            benefit: 'No vendor lock-in',
            description: 'switching or adding AI models does not require rebuilding integrations'
        },
        {
            benefit: 'Standardised security',
            description: 'consistent authentication, access controls, and audit logging across all systems'
        },
        {
            benefit: 'Neutral governance',
            description: 'Linux Foundation controls the protocol, independent of any single AI vendor'
        },
        {
            benefit: 'Custom server builds',
            description: 'Computyne builds MCP servers for proprietary internal systems as a standard service'
        }
    ]},
{title:"LLM providers and models",rows:[
        {
            provider: 'Anthropic Claude',
            models: 'Claude Opus 4.6, Sonnet 4.6, Haiku 4.5',
            bestFor: 'Complex reasoning, long-context document agents, code automation, agentic loops. Stripe deployed Claude Code across 1,370 engineers.',
            deployment: 'Anthropic API, AWS Bedrock, Google Vertex AI, on-premise via Bedrock'
        },
        {
            provider: 'OpenAI',
            models: 'GPT-4o, o3, o4-mini, GPT-4o-mini',
            bestFor: 'General-purpose agents, function calling, multi-modal tasks. Cost-route volume tasks to mini models.',
            deployment: 'OpenAI API, Azure OpenAI, AWS Bedrock'
        },
        {
            provider: 'Google Gemini',
            models: 'Gemini 2.5 Pro, Gemini 2.0 Flash',
            bestFor: 'Multi-modal workflows, Google Workspace native, 1M token window for massive document context.',
            deployment: 'Google AI Studio, Vertex AI, Google Cloud'
        },
        {
            provider: 'Meta Llama (open source)',
            models: 'Llama 4 Scout, Llama 4 Maverick, Llama 3.3',
            bestFor: 'On-premise and air-gapped deployments. Zero data leaves your environment. No usage fees.',
            deployment: 'Self-hosted, AWS Bedrock, Groq, Together AI'
        },
        {
            provider: 'Mistral AI',
            models: 'Mistral Large, Mistral Small, Codestral',
            bestFor: 'European data residency, GDPR-native. Strong coding performance. Azure AI Foundry available.',
            deployment: 'Mistral API, Azure AI Foundry, self-hosted'
        },
        {
            provider: 'DeepSeek',
            models: 'DeepSeek V3, DeepSeek R1',
            bestFor: 'Cost-efficient reasoning at scale. Strong coding and analysis at a fraction of proprietary model costs.',
            deployment: 'DeepSeek API, self-hosted, various cloud providers'
        },
        {
            provider: 'Cohere',
            models: 'Command R+, Command A',
            bestFor: 'Enterprise RAG pipelines, grounded retrieval, reranking, multi-lingual support.',
            deployment: 'Cohere API, Azure AI Foundry, AWS Bedrock'
        }
    ]},
{title:"Communication tools",rows:[
        {
            tool: 'Slack',
            capabilities: 'Post notifications, read messages, create channels, respond to commands, route tickets, send summaries'
        },
        {
            tool: 'Microsoft Teams',
            capabilities: 'Send automated updates, create meeting summaries, trigger workflows from messages, post agent results'
        },
        {
            tool: 'Gmail / Google Workspace',
            capabilities: 'Draft and send emails, read and categorise inbox, trigger workflows, update Sheets and Docs'
        },
        {
            tool: 'Outlook / Microsoft 365',
            capabilities: 'Draft and send emails, calendar scheduling, update SharePoint, Power Automate integration'
        },
        {
            tool: 'Zoom / Google Meet',
            capabilities: 'Transcribe and summarise meetings, extract action items, auto-update project management tools'
        }
    ]},
{title:"CRM tools",rows:[
        {
            tool: 'Salesforce',
            capabilities: 'Read and update contacts, log call notes, create opportunities, qualify leads, generate pipeline reports'
        },
        {
            tool: 'HubSpot',
            capabilities: 'Enrich contacts, automate email sequences, update deal stages, generate content drafts, pull analytics'
        },
        {
            tool: 'Pipedrive',
            capabilities: 'Update deal records, trigger follow-up tasks, generate activity reports, enrich prospects'
        },
        {
            tool: 'Apollo / Clay',
            capabilities: 'Automated lead research, email personalisation at scale, CRM enrichment, outbound sequence triggering'
        },
        {
            tool: 'Mailchimp / ActiveCampaign',
            capabilities: 'Trigger campaigns from agent actions, update audience segments, generate email drafts'
        }
    ]},
{title:"Project management",rows:[
        {
            tool: 'Jira',
            capabilities: 'Create and update issues, generate sprint summaries, triage bug reports, post code review results'
        },
        {
            tool: 'Linear',
            capabilities: 'Create issues from Slack/email, update statuses, generate sprint reports, auto-label and prioritise'
        },
        {
            tool: 'Notion',
            capabilities: 'Update databases, generate documentation, create project briefs, maintain knowledge bases'
        },
        {
            tool: 'Asana / ClickUp',
            capabilities: 'Create tasks from triggers, update statuses, generate progress reports, automate recurring tasks'
        },
        {
            tool: 'GitHub / GitLab',
            capabilities: 'Review PRs, triage issues, analyse CI failures, generate changelogs, run code quality checks'
        }
    ]},
{title:"Finance tools",rows:[
        {
            tool: 'QuickBooks / Xero',
            capabilities: 'Process invoices, reconcile transactions, flag anomalies, generate expense summaries'
        },
        {
            tool: 'Stripe',
            capabilities: 'Monitor payment events, trigger alerts on failures, generate revenue reports, automate dunning'
        },
        {
            tool: 'BambooHR / Workday',
            capabilities: 'Automate onboarding task creation, update employee records, generate HR reports'
        },
        {
            tool: 'Greenhouse / Lever',
            capabilities: 'Screen CVs against job criteria, schedule interviews, update candidate statuses'
        },
        {
            tool: 'Zendesk / Freshdesk / ServiceNow',
            capabilities: 'Triage tickets, draft first responses, escalate by priority, generate support performance reports'
        }
    ]}
];
