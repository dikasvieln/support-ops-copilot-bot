import Head from 'next/head';
import styles from './index.module.scss';

const navigation = [
  { label: 'Overview', icon: 'grid', target: '#overview', active: true },
  { label: 'Conversations', icon: 'chat', target: '#conversations' },
  { label: 'Knowledge base', icon: 'documents', target: '#knowledge' },
  { label: 'Ingestion jobs', icon: 'upload', target: '#ingestion' },
  { label: 'Evaluations', icon: 'chart', target: '#evaluations' },
];

const activity = [
  {
    question: 'Refund for a damaged item',
    type: 'Policy answer',
    status: 'Answered',
    time: '2 min ago',
    initials: 'JD',
    color: 'blue',
  },
  {
    question: 'Billing tickets opened last week',
    type: 'Data query',
    status: 'Answered',
    time: '18 min ago',
    initials: 'MK',
    color: 'purple',
  },
  {
    question: 'Replacement shipment is delayed',
    type: 'Policy answer',
    status: 'Needs review',
    time: '34 min ago',
    initials: 'AL',
    color: 'orange',
  },
  {
    question: 'Frequent complaints for order #4821',
    type: 'Mixed answer',
    status: 'Answered',
    time: '1 hr ago',
    initials: 'TS',
    color: 'green',
  },
];

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
    chat: 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z',
    documents: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8',
    upload: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12',
    chart: 'M3 3v18h18M18 17V9M13 17V5M8 17v-3',
    settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.6 2.8-.2-.1a1.7 1.7 0 0 0-1.8.2l-.1.1h-3.2l-.1-.2a1.7 1.7 0 0 0-1.5-1 1.7 1.7 0 0 0-1.5 1l-.1.2H6.5l-.1-.1a1.7 1.7 0 0 0-1.8-.2l-.2.1-1.6-2.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H1.5v-3.2h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.6-2.8.2.1a1.7 1.7 0 0 0 1.8-.2l.1-.1h3.2l.1.2a1.7 1.7 0 0 0 1.5 1 1.7 1.7 0 0 0 1.5-1l.1-.2h3.2l.1.1a1.7 1.7 0 0 0 1.8.2l.2-.1 1.6 2.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1z',
    search: 'm21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
    arrow: 'M7 17 17 7M7 7h10v10',
    check: 'm5 12 4 4L19 6',
    clock: 'M12 8v4l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z',
    sparkle: 'm12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3zM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z',
    database: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    layers: 'm12 2 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5',
  };

  return (
    <svg
      aria-hidden="true"
      className={styles.icon}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Index() {
  return (
    <>
      <Head>
        <title>Support Ops | Copilot</title>
        <meta
          name="description"
          content="A prototype support operations dashboard for Support Ops Copilot."
        />
      </Head>
      <div className={styles.appShell}>
        <aside className={styles.sidebar}>
          <a className={styles.brand} href="#overview" aria-label="Support Ops home">
            <span className={styles.brandMark}>
              <Icon name="sparkle" />
            </span>
            <span className={styles.brandText}>
              <strong>support<span>ops</span></strong>
              <small>INTELLIGENCE PLATFORM</small>
            </span>
          </a>

          <div className={styles.workspace}>
            <span className={styles.workspaceAvatar}>N</span>
            <span className={styles.workspaceText}>
              <strong>Northstar Support</strong>
              <small>Workspace</small>
            </span>
            <span className={styles.workspaceChevron}>⌄</span>
          </div>

          <p className={styles.navLabel}>WORKSPACE</p>
          <nav className={styles.navigation} aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                className={`${styles.navItem} ${item.active ? styles.navActive : ''}`}
                href={item.target}
                key={item.label}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
                {item.label === 'Ingestion jobs' && (
                  <span className={styles.navCount}>6</span>
                )}
              </a>
            ))}
          </nav>

          <div className={styles.sidebarBottom}>
            <div className={styles.planCard}>
              <span className={styles.planIcon}><Icon name="layers" /></span>
              <strong>Prototype workspace</strong>
              <p>Sample data only. No live services are connected.</p>
              <a href="#architecture">View architecture <span>→</span></a>
            </div>
            <a className={styles.navItem} href="#settings">
              <Icon name="settings" />
              <span>Settings</span>
            </a>
            <div className={styles.profile}>
              <span className={styles.profileAvatar}>SC</span>
              <span className={styles.workspaceText}>
                <strong>Sam Carter</strong>
                <small>Support lead</small>
              </span>
              <span className={styles.profileMenu}>···</span>
            </div>
          </div>
        </aside>

        <main className={styles.main}>
          <header className={styles.topbar}>
            <div className={styles.breadcrumb}>
              <span>Workspace</span><span className={styles.slash}>/</span><strong>Overview</strong>
            </div>
            <div className={styles.topbarActions}>
              <span className={styles.prototypePill}><span /> Prototype mode</span>
              <button className={styles.iconButton} type="button" aria-label="Notifications">
                <Icon name="bell" />
                <i />
              </button>
              <button className={styles.helpButton} type="button">?</button>
            </div>
          </header>

          <div className={styles.content} id="overview">
            <section className={styles.pageHeading}>
              <div>
                <p className={styles.eyebrow}>MONDAY, DECEMBER 8, 2026 <span>·</span> YOUR SUPPORT WORKSPACE</p>
                <h1>Good morning, Sam <span>✳</span></h1>
                <p className={styles.subheading}>Here&apos;s what&apos;s happening across your support operations.</p>
              </div>
              <button className={styles.primaryButton} type="button" disabled title="Available when integrations are added">
                <span>＋</span> New conversation
              </button>
            </section>

            <section className={styles.metrics} aria-label="Support metrics">
              <article className={styles.metricCard}>
                <div className={styles.metricTop}><span>Questions today</span><span className={`${styles.metricIcon} ${styles.blueIcon}`}><Icon name="chat" /></span></div>
                <strong className={styles.metricValue}>128</strong>
                <p><span className={styles.positive}>↗ 12.8%</span> <span>vs. last week</span></p>
                <div className={styles.sparkline}><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              </article>
              <article className={styles.metricCard} id="evaluations">
                <div className={styles.metricTop}><span>Answer confidence</span><span className={`${styles.metricIcon} ${styles.greenIcon}`}><Icon name="sparkle" /></span></div>
                <strong className={styles.metricValue}>94.2<span className={styles.metricUnit}>%</span></strong>
                <p><span className={styles.positive}>↗ 2.4%</span> <span>vs. last week</span></p>
                <div className={`${styles.sparkline} ${styles.greenSpark}`}><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              </article>
              <article className={styles.metricCard} id="knowledge">
                <div className={styles.metricTop}><span>Documents indexed</span><span className={`${styles.metricIcon} ${styles.purpleIcon}`}><Icon name="documents" /></span></div>
                <strong className={styles.metricValue}>2,480</strong>
                <p><span className={styles.neutral}>Across 18 sources</span></p>
                <div className={styles.metricFooter}><span className={styles.miniAvatars}><i>R</i><i>G</i><i>+</i></span><span>Last synced 8:42 AM</span></div>
              </article>
              <article className={styles.metricCard} id="ingestion">
                <div className={styles.metricTop}><span>Ingestion queue</span><span className={`${styles.metricIcon} ${styles.orangeIcon}`}><Icon name="upload" /></span></div>
                <strong className={styles.metricValue}>06</strong>
                <p><span className={styles.queueDot} /> <span>4 processing · 2 queued</span></p>
                <div className={styles.progressTrack}><span /></div>
              </article>
            </section>

            <section className={styles.featureGrid}>
              <article className={`${styles.card} ${styles.copilotCard}`}>
                <div className={styles.sectionHeader}>
                  <div className={styles.sectionTitle}>
                    <span className={`${styles.sectionIcon} ${styles.copilotIcon}`}><Icon name="sparkle" /></span>
                    <div><h2>Copilot preview</h2><p>A sample answer with its supporting context</p></div>
                  </div>
                  <span className={styles.sampleBadge}>SAMPLE</span>
                </div>
                <div className={styles.questionBubble}>
                  <span className={styles.questionAvatar}>SC</span>
                  <p>What&apos;s our refund policy for a damaged item?</p>
                </div>
                <div className={styles.answerBlock}>
                  <span className={styles.answerAvatar}><Icon name="sparkle" /></span>
                  <div className={styles.answerContent}>
                    <div className={styles.answerLabel}>COPILOT <span>·</span> Just now</div>
                    <p>For damaged items, customers can request a full refund or a replacement within <strong>30 days of delivery</strong>. Ask them to share a photo of the damage and their order number so the team can process the request.</p>
                    <div className={styles.citations}>
                      <span className={styles.citationLabel}>SOURCES</span>
                      <span className={styles.citation}><span className={styles.pdfIcon}>PDF</span> Returns &amp; Refunds Policy <small>p. 04</small></span>
                      <span className={styles.citation}><span className={styles.docIcon}>≡</span> Damaged Item SOP <small>§ 2.1</small></span>
                    </div>
                    <div className={styles.trace}>
                      <span className={styles.traceLine} />
                      <Icon name="search" />
                      <span>search_docs</span>
                      <span className={styles.traceArrow}>→</span>
                      <span className={styles.traceResult}>2 sources found</span>
                      <span className={styles.traceTime}>0.8s</span>
                    </div>
                  </div>
                </div>
                <div className={styles.composer}>
                  <Icon name="sparkle" />
                  <span>Ask a question about your support data...</span>
                  <button type="button" disabled aria-label="Send sample question">↑</button>
                </div>
                <p className={styles.disclaimer}>Preview uses illustrative sample content. Copilot is not connected to a live model.</p>
              </article>

              <article className={`${styles.card} ${styles.architectureCard}`} id="architecture">
                <div className={styles.sectionHeader}>
                  <div className={styles.sectionTitle}>
                    <span className={`${styles.sectionIcon} ${styles.architectureIcon}`}><Icon name="layers" /></span>
                    <div><h2>System architecture</h2><p>Services in the target design</p></div>
                  </div>
                  <span className={styles.architectureLink}>DESIGN <Icon name="arrow" /></span>
                </div>
                <div className={styles.architectureFlow}>
                  <div className={styles.archLayer}>
                    <span className={`${styles.archIcon} ${styles.webIcon}`}>W</span>
                    <span className={styles.archText}><strong>Web application</strong><small>Next.js · Browser UI</small></span>
                    <span className={styles.archStatus}>PROTOTYPE</span>
                  </div>
                  <div className={styles.flowConnector}><i /><span>BFF / SSE</span><i /></div>
                  <div className={styles.archLayer}>
                    <span className={`${styles.archIcon} ${styles.apiIcon}`}>A</span>
                    <span className={styles.archText}><strong>API service</strong><small>FastAPI · Agent orchestration</small></span>
                    <span className={styles.archStatusMuted}>SCAFFOLD</span>
                  </div>
                  <div className={styles.flowBranch}>
                    <div className={styles.branchStem} />
                    <div className={styles.branchItems}>
                      <div><span className={`${styles.smallArchIcon} ${styles.dbIcon}`}><Icon name="database" /></span><span><strong>Postgres</strong><small>pgvector</small></span></div>
                      <div><span className={`${styles.smallArchIcon} ${styles.queueIcon}`}><Icon name="layers" /></span><span><strong>Redis</strong><small>Ingestion queue</small></span></div>
                    </div>
                  </div>
                  <div className={styles.archLayer}>
                    <span className={`${styles.archIcon} ${styles.workerIcon}`}><Icon name="upload" /></span>
                    <span className={styles.archText}><strong>Ingestion worker</strong><small>Parse · Clean · Chunk · Embed</small></span>
                    <span className={styles.archStatusMuted}>PLANNED</span>
                  </div>
                </div>
                <p className={styles.archFootnote}><span /> Architecture is a target-state illustration, not a live service map.</p>
              </article>
            </section>

            <section className={`${styles.card} ${styles.activityCard}`} id="conversations">
              <div className={styles.sectionHeader}>
                <div className={styles.sectionTitle}>
                  <span className={`${styles.sectionIcon} ${styles.activityIcon}`}><Icon name="clock" /></span>
                  <div><h2>Recent conversations</h2><p>A sample of questions from your team</p></div>
                </div>
                <a className={styles.viewAll} href="#conversations">View all <span>→</span></a>
              </div>
              <div className={styles.tableWrap}>
                <table className={styles.activityTable}>
                  <thead><tr><th>QUESTION</th><th>TYPE</th><th>STATUS</th><th>ASKED BY</th><th>TIME</th><th /></tr></thead>
                  <tbody>
                    {activity.map((item) => (
                      <tr key={item.question}>
                        <td className={styles.questionCell}>{item.question}</td>
                        <td><span className={styles.typePill}>{item.type}</span></td>
                        <td><span className={`${styles.status} ${item.status === 'Answered' ? styles.statusDone : styles.statusReview}`}><i />{item.status}</span></td>
                        <td><span className={`${styles.userAvatar} ${styles[item.color]}`}>{item.initials}</span></td>
                        <td className={styles.timeCell}>{item.time}</td>
                        <td className={styles.rowArrow}>↗</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={styles.tableNote}>Example data shown for prototype purposes <span>·</span> No customer or ticket data is connected</p>
            </section>

            <footer className={styles.footer}>
              <span>SUPPORT OPS COPILOT <span>·</span> STARTER PROTOTYPE</span>
              <span>Built for the support team <span className={styles.footerSpark}>✳</span></span>
            </footer>
          </div>
        </main>
      </div>
    </>
  );
}

export default Index;
