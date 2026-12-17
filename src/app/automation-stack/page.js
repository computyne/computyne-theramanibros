'use client';

import React from 'react';
import Link from 'next/link';
import ServiceQuoteForm from '@/components/shared/ServiceQuoteForm/ServiceQuoteForm';
import {questions} from './questions';

const AutomationStackPage = () => {
    return (
        <>
            <main className="automation-stack-page">
                <section className="hero-section section-gap-y">
                    <div className="container">
                        <div className="stackIntro">
                            <h1 className="page-title">
                                AI workflow automation tools and integrations
                            </h1>
                            <p className="page-subtitle">
                                Computyne connects your documents, business rules and existing software. Compare tools for extracting data, routing exceptions to a reviewer and returning approved records to your systems.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="workflow-orchestration section-gap-y">
                    <div className="container">
                        <h2 className="section-title">Workflow Orchestration Platforms</h2>
                        <div className="table-responsive" role="region" tabIndex={0} aria-label="Workflow orchestration platforms">
                            <table className="automation-table">
                                <thead>
                                    <tr>
                                        <th>Platform</th>
                                        <th>Best For</th>
                                        <th>Key Capability</th>
                                        <th>Computyne Use Cases</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>n8n</strong></td>
                                        <td>Technical teams, self-hosted enterprise</td>
                                        <td>Connect webhooks, APIs and review steps in a self-hosted workflow.</td>
                                        <td>Complex multi-branch workflows, data pipeline automation, on-premise deployments, agentic task automation</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Make (Integromat)</strong></td>
                                        <td>Mid-market ops teams, branching logic</td>
                                        <td>Visual scenario builder, powerful data transforms, MCP server support, cost-efficient at high volume.</td>
                                        <td>Approval workflows, data enrichment pipelines, CRM sync automation, cross-department orchestration</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Zapier</strong></td>
                                        <td>Non-technical teams, rapid no-code builds</td>
                                        <td>Connect applications through triggers, filters and actions.</td>
                                        <td>Marketing automation, sales triggers, CRM and email connections, quick-win process automation</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Power Automate</strong></td>
                                        <td>Microsoft 365 enterprise shops</td>
                                        <td>Deep MS ecosystem: SharePoint, Teams, Dynamics. Desktop RPA flows for legacy software.</td>
                                        <td>Legacy system automation, SharePoint document workflows, Teams approval chains, Dynamics CRM flows</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Pipedream</strong></td>
                                        <td>Developer-first serverless automation</td>
                                        <td>Code-first with Node.js, Python, Go. Low-latency serverless runtime, pre-built API triggers.</td>
                                        <td>Webhook-triggered automation, API event processing, CI/CD trigger pipelines</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Pabbly Connect</strong></td>
                                        <td>SMB and budget-conscious teams</td>
                                        <td>Trigger actions across connected applications.</td>
                                        <td>Budget automation for SMBs, Shopify and eCommerce workflows, email marketing automation</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Activepieces</strong></td>
                                        <td>Privacy-first, self-hosted alternative</td>
                                        <td>Open-source, air-gapped deployment, growing integration library.</td>
                                        <td>Regulated sector automation, on-premise integrations, organisations with strict data residency</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <section className="agentic-frameworks section-gap-y bg-light">
                    <div className="container">
                        <h2 className="section-title">Agentic AI Frameworks</h2>
                        <div className="table-responsive" role="region" tabIndex={0} aria-label="Agentic AI frameworks">
                            <table className="automation-table">
                                <thead>
                                    <tr>
                                        <th>Framework</th>
                                        <th>Type</th>
                                        <th>Key Capability</th>
                                        <th>Computyne Application</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Claude Code (Anthropic)</strong></td>
                                        <td>Agentic coding and automation</td>
                                        <td>Reads entire codebases, multi-file editing, CLI and IDE, multi-agent spawning, MCP-connected, CI/CD integration.</td>
                                        <td>Developer workflow automation, automated code review, CI/CD pipeline agents, documentation automation</td>
                                    </tr>
                                    <tr>
                                        <td><strong>LangChain / LangGraph</strong></td>
                                        <td>Open-source orchestration</td>
                                        <td>LLM chains, tool use, stateful multi-agent graphs, RAG pipelines. 70 AI-specific nodes in n8n integration.</td>
                                        <td>Complex reasoning agents, stateful multi-step workflows, RAG system builds, agent memory management</td>
                                    </tr>
                                    <tr>
                                        <td><strong>CrewAI</strong></td>
                                        <td>Multi-agent collaboration</td>
                                        <td>Role-based agent crews with defined tasks, sequential and parallel execution, built-in observability.</td>
                                        <td>Research and analysis crews, content production agents, multi-role business process automation</td>
                                    </tr>
                                    <tr>
                                        <td><strong>AutoGen (Microsoft)</strong></td>
                                        <td>Conversation-driven multi-agent</td>
                                        <td>Agents communicate to solve tasks, code execution, human-in-loop integration.</td>
                                        <td>Research automation, software engineering agents, complex problem-solving workflows</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Relevance AI</strong></td>
                                        <td>No-code agent builder for ops</td>
                                        <td>AI teammates without code, Salesforce, HubSpot, Airtable, Slack connectors. LLM-agnostic.</td>
                                        <td>Operations automation for non-technical teams, sales and support agent builds</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Vellum AI</strong></td>
                                        <td>AI-native agent and LLM ops</td>
                                        <td>Natural language agent building, evals, versioning, tracing. Cloud, VPC, or on-prem deployment.</td>
                                        <td>Production LLM app management, agent performance evaluation, enterprise AI ops</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <section className="mcp-integration section-gap-y">
                    <div className="container">
                        <h2 className="section-title">Connecting AI agents to business systems with MCP</h2>
                        <p className="section-description">
                            Model Context Protocol (MCP) lets compatible AI applications access tools and data through a common interface. For example, a support agent can retrieve a customer record before drafting a response.
                        </p>
                        <p className="section-description">
                            Define which records the agent can read, which changes need approval and who reviews exceptions before connecting a live system.
                        </p>

                        <h3 className="subsection-title">What Computyne Connects via MCP</h3>
                        <div className="table-responsive" role="region" tabIndex={0} aria-label="Model Context Protocol integrations">
                            <table className="automation-table">
                                <thead>
                                    <tr>
                                        <th>Category</th>
                                        <th>Tools and Platforms</th>
                                        <th>What Agents Do</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>CRM and Sales</strong></td>
                                        <td>Salesforce, HubSpot, Pipedrive, Apollo</td>
                                        <td>Read and update contacts, log activities, qualify and route leads, create opportunities automatically</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Communication</strong></td>
                                        <td>Slack, Microsoft Teams, Gmail, Outlook, Discord</td>
                                        <td>Send notifications, draft emails, read messages, create channels, trigger comms from workflow events</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Project Management</strong></td>
                                        <td>Jira, Linear, Asana, Notion, ClickUp, Trello</td>
                                        <td>Create tickets, update statuses, assign tasks, generate sprint summaries, track blockers</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Documents and Files</strong></td>
                                        <td>Google Drive, SharePoint, Confluence, Dropbox, OneDrive</td>
                                        <td>Read documents, generate files, search knowledge bases, maintain and update documentation</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Developer Tools</strong></td>
                                        <td>GitHub, GitLab, Sentry, Sourcegraph, Replit, Cursor</td>
                                        <td>Review PRs, triage issues, analyse CI failures, generate code, monitor deployment pipelines</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Databases</strong></td>
                                        <td>PostgreSQL, MySQL, MongoDB, Redis, BigQuery, Snowflake</td>
                                        <td>Query in natural language, update records, generate reports from live data</td>
                                    </tr>
                                    <tr>
                                        <td><strong>eCommerce</strong></td>
                                        <td>Shopify, WooCommerce, Magento, custom catalogue APIs</td>
                                        <td>Update listings, monitor competitor pricing, process orders, handle inventory alerts</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Finance and Accounting</strong></td>
                                        <td>QuickBooks, Xero, Stripe, NetSuite, Sage</td>
                                        <td>Process invoices, reconcile accounts, flag anomalies, generate financial summaries</td>
                                    </tr>
                                    <tr>
                                        <td><strong>HR and People Ops</strong></td>
                                        <td>BambooHR, Workday, Greenhouse, Lever, Rippling</td>
                                        <td>Screen CVs, schedule interviews, manage onboarding tasks, update employee records</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Marketing and Analytics</strong></td>
                                        <td>HubSpot Marketing, Mailchimp, Google Analytics, Semrush</td>
                                        <td>Pull campaign data, draft content briefs, update lead scores, generate performance reports</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Custom Internal Systems</strong></td>
                                        <td>Proprietary databases, legacy APIs, internal tools</td>
                                        <td>Computyne builds bespoke MCP servers for any client-specific data source or internal system</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h3 className="subsection-title">Why MCP Matters for Enterprise Clients</h3>
                        <ul className="feature-list">
                            <li>Expose only the tools needed for the task.</li>
                            <li>Test how each connected application handles errors and missing values.</li>
                            <li>Set access permissions and logging requirements for each system.</li>
                            <li>Assign a reviewer for actions that change customer records.</li>
                            <li><strong>Custom server builds:</strong> Computyne builds MCP servers for proprietary internal systems as a standard service</li>
                        </ul>
                    </div>
                </section>

                <section className="llm-providers section-gap-y bg-light">
                    <div className="container">
                        <h2 className="section-title">How to choose a language model for your workflow</h2>
                        <p className="section-description">
                            Test candidate models on the same sample. Compare errors by field, response time, data handling requirements and cost per approved result. Confirm model availability with your provider before deployment.
                        </p>

                        <div className="table-responsive" role="region" tabIndex={0} aria-label="Language models">
                            <table className="automation-table">
                                <thead>
                                    <tr>
                                        <th>Provider</th>
                                        <th>Models</th>
                                        <th>Best For</th>
                                        <th>Deployment Options</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Anthropic Claude</strong></td>
                                        <td>Claude Opus 4.6, Sonnet 4.6, Haiku 4.5</td>
                                        <td>Complex reasoning, long-context document agents, code automation, agentic loops.</td>
                                        <td>Anthropic API, AWS Bedrock, Google Vertex AI, managed cloud deployment</td>
                                    </tr>
                                    <tr>
                                        <td><strong>OpenAI</strong></td>
                                        <td>GPT-4o, o3, o4-mini, GPT-4o-mini</td>
                                        <td>General-purpose agents, function calling, multi-modal tasks. Cost-route volume tasks to mini models.</td>
                                        <td>OpenAI API, Azure OpenAI, AWS Bedrock</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Google Gemini</strong></td>
                                        <td>Gemini 2.5 Pro, Gemini 2.0 Flash</td>
                                        <td>Multi-modal workflows, Google Workspace native, long-document review.</td>
                                        <td>Google AI Studio, Vertex AI, Google Cloud</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Meta Llama (open source)</strong></td>
                                        <td>Llama 4 Scout, Llama 4 Maverick, Llama 3.3</td>
                                        <td>On-premise and air-gapped deployments. Check infrastructure costs, licence terms and network access.</td>
                                        <td>Self-hosted, AWS Bedrock, Groq, Together AI</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Mistral AI</strong></td>
                                        <td>Mistral Large, Mistral Small, Codestral</td>
                                        <td>Review data residency for the selected region. Strong coding performance. Azure AI Foundry available.</td>
                                        <td>Mistral API, Azure AI Foundry, self-hosted</td>
                                    </tr>
                                    <tr>
                                        <td><strong>DeepSeek</strong></td>
                                        <td>DeepSeek V3, DeepSeek R1</td>
                                        <td>Cost-efficient reasoning at scale. Strong coding and analysis at a fraction of proprietary model costs.</td>
                                        <td>DeepSeek API, self-hosted, various cloud providers</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Cohere</strong></td>
                                        <td>Command R+, Command A</td>
                                        <td>Enterprise RAG pipelines, grounded retrieval, reranking, multi-lingual support.</td>
                                        <td>Cohere API, Azure AI Foundry, AWS Bedrock</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h3 className="subsection-title">Model-Mixing Cost Strategy</h3>
                        <p className="section-description">
                            A team can use one model for routine classification and another for complex documents. Include the cost of retries and manual checks when comparing options.
                        </p>
                    </div>
                </section>

                <section className="productivity-integrations section-gap-y">
                    <div className="container">
                        <h2 className="section-title">Examples of business software integrations</h2>
                        <p className="section-description">
                            Confirm API access and account permissions for each application. The examples below show tasks to consider when scoping a workflow.
                        </p>

                        <h3 className="subsection-title">Communication and Collaboration</h3>
                        <div className="table-responsive" role="region" tabIndex={0} aria-label="Communication and collaboration">
                            <table className="automation-table">
                                <thead>
                                    <tr>
                                        <th>Tool</th>
                                        <th>What AI Agents Can Do</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Slack</strong></td>
                                        <td>Post notifications, read messages, create channels, respond to commands, route tickets, send summaries</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Microsoft Teams</strong></td>
                                        <td>Send automated updates, create meeting summaries, trigger workflows from messages, post agent results</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Gmail / Google Workspace</strong></td>
                                        <td>Draft and send emails, read and categorise inbox, trigger workflows, update Sheets and Docs</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Outlook / Microsoft 365</strong></td>
                                        <td>Draft and send emails, calendar scheduling, update SharePoint, Power Automate integration</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Zoom / Google Meet</strong></td>
                                        <td>Transcribe and summarise meetings, extract action items, auto-update project management tools</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h3 className="subsection-title">CRM, Sales and Marketing</h3>
                        <div className="table-responsive" role="region" tabIndex={0} aria-label="CRM, sales and marketing">
                            <table className="automation-table">
                                <thead>
                                    <tr>
                                        <th>Tool</th>
                                        <th>What AI Agents Can Do</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Salesforce</strong></td>
                                        <td>Read and update contacts, log call notes, create opportunities, qualify leads, generate pipeline reports</td>
                                    </tr>
                                    <tr>
                                        <td><strong>HubSpot</strong></td>
                                        <td>Enrich contacts, automate email sequences, update deal stages, generate content drafts, pull analytics</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Pipedrive</strong></td>
                                        <td>Update deal records, trigger follow-up tasks, generate activity reports, enrich prospects</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Apollo / Clay</strong></td>
                                        <td>Automated lead research, email personalisation at scale, CRM enrichment, outbound sequence triggering</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Mailchimp / ActiveCampaign</strong></td>
                                        <td>Trigger campaigns from agent actions, update audience segments, generate email drafts</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h3 className="subsection-title">Project Management and Developer Tools</h3>
                        <div className="table-responsive" role="region" tabIndex={0} aria-label="Project management and developer tools">
                            <table className="automation-table">
                                <thead>
                                    <tr>
                                        <th>Tool</th>
                                        <th>What AI Agents Can Do</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Jira</strong></td>
                                        <td>Create and update issues, generate sprint summaries, triage bug reports, post code review results</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Linear</strong></td>
                                        <td>Create issues from Slack/email, update statuses, generate sprint reports, auto-label and prioritise</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Notion</strong></td>
                                        <td>Update databases, generate documentation, create project briefs, maintain knowledge bases</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Asana / ClickUp</strong></td>
                                        <td>Create tasks from triggers, update statuses, generate progress reports, automate recurring tasks</td>
                                    </tr>
                                    <tr>
                                        <td><strong>GitHub / GitLab</strong></td>
                                        <td>Review PRs, triage issues, analyse CI failures, generate changelogs, run code quality checks</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h3 className="subsection-title">Finance, HR and Operations</h3>
                        <div className="table-responsive" role="region" tabIndex={0} aria-label="Finance, HR and operations">
                            <table className="automation-table">
                                <thead>
                                    <tr>
                                        <th>Tool</th>
                                        <th>What AI Agents Can Do</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>QuickBooks / Xero</strong></td>
                                        <td>Process invoices, reconcile transactions, flag anomalies, generate expense summaries</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Stripe</strong></td>
                                        <td>Monitor payment events, trigger alerts on failures, generate revenue reports, automate dunning</td>
                                    </tr>
                                    <tr>
                                        <td><strong>BambooHR / Workday</strong></td>
                                        <td>Automate onboarding task creation, update employee records, generate HR reports</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Greenhouse / Lever</strong></td>
                                        <td>Screen CVs against job criteria, schedule interviews, update candidate statuses</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Zendesk / Freshdesk / ServiceNow</strong></td>
                                        <td>Triage tickets, draft first responses, escalate by priority, generate support performance reports</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
                <section className="section-gap-y bg-light">
                    <div className="container">
                        <h2 className="section-title">Planning an automation project</h2>
                        {questions.map(([question, answer]) => <details key={question}>
                            <summary>{question}</summary><p>{answer}</p>
                        </details>)}
                        <p className="related">Explore <Link href="/ai-agents-workflow-automation">AI agent development</Link> and <Link href="/data-validation-services">human data validation</Link>.</p>
                    </div>
                </section>
                <ServiceQuoteForm config={{
                    sourcePage: '/automation-stack', service: 'Workflow automation and integrations',
                    title: 'Discuss your automation project',
                    intro: 'Tell us which applications you use, what starts the workflow and where your team needs to approve the result.',
                }}/>
            </main>

            <style jsx>{`
                .automation-stack-page {
                    min-height: 100vh;
                }

                .hero-section {
                    background: linear-gradient(112deg, #081d29, #104855);
                    color: white;
                    padding: 80px 0;
                }

                .hero-section.section-gap-y { padding-block: var(--site-section-space); }
                .stackIntro { max-width: 900px; }
                .stackIntro .page-subtitle { color: #e2eff4; --site-copy-size: var(--site-intro-size); }
                details { border-bottom: 1px solid #cddfe5; padding-block: 18px; max-width: 850px; }
                summary { font-weight: 700; color: #102b46; }
                details p, .related { margin: 16px 0 0; }
                .related a { color: #006269; text-decoration: underline; }
                .page-title {
                    font-size: 3rem;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                    line-height: 1.2;
                }

                .page-subtitle {
                    font-size: 1.25rem;
                    max-width: 62ch;
                    margin: 0;
                    line-height: 1.6;
                    opacity: 0.95;
                }

                .section-gap-y {
                    padding: 60px 0;
                }

                .bg-light {
                    background-color: #f8f9fa;
                }

                .section-title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: var(--site-content-gap);
                    color: #2d3748;
                }

                .subsection-title {
                    font-size: 1.75rem;
                    font-weight: 600;
                    margin: 2.5rem 0 1.5rem;
                    color: #2d3748;
                }

                .section-description {
                    font-size: 1.125rem;
                    line-height: 1.7;
                    color: #4a5568;
                    margin-bottom: 2rem;
                    max-width: 900px;
                }

                .automation-table {
                    width: 100%;
                    border-collapse: collapse;
                    background: white;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }

                .automation-table th {
                    background: #4a5568;
                    color: white;
                    padding: 1rem;
                    text-align: left;
                    font-weight: 600;
                    font-size: 0.95rem;
                }

                .automation-table td {
                    padding: 1rem;
                    border-bottom: 1px solid #e2e8f0;
                    vertical-align: top;
                    line-height: 1.6;
                }

                .automation-table tr:last-child td {
                    border-bottom: none;
                }

                .automation-table tr:hover {
                    background-color: #f7fafc;
                }

                .table-responsive:focus-visible {
                    outline: 3px solid #065b86;
                    outline-offset: 4px;
                }

                .table-responsive {
                    overflow-x: auto;
                    margin-bottom: 2rem;
                }

                .feature-list {
                    list-style: none;
                    padding: 0;
                }

                .feature-list li {
                    padding: 1rem 0;
                    border-bottom: 1px solid #e2e8f0;
                    line-height: 1.6;
                }

                .feature-list li:last-child {
                    border-bottom: none;
                }

                .feature-list li::before {
                    content: "✓";
                    color: #48bb78;
                    font-weight: bold;
                    margin-right: 0.75rem;
                    font-size: 1.2rem;
                }

                @media (max-width: 768px) {
                    .page-title {
                        font-size: 2rem;
                    }

                    .section-title {
                        font-size: 1.75rem;
                    }

                    .subsection-title {
                        font-size: 1.5rem;
                    }

                    .automation-table {
                        font-size: 0.875rem;
                    }

                    .automation-table th,
                    .automation-table td {
                        padding: 0.75rem 0.5rem;
                    }
                }
            `}</style>
        </>
    );
};

export default AutomationStackPage;
