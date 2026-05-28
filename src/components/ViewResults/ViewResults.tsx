import styles from "./ViewResults.module.css";
import { FontAwesomeIcon } from "../FontAwesomeIcon";
import { ScoreGauge, toGaugeRisk } from "../ScoreGauge";

type RiskLabel = "Very Low Risk" | "Low Risk" | "Medium Risk" | "High Risk";

type DomainCard = {
  title: string;
  description: string;
  score: number;
  risk: RiskLabel;
};

const contentsNav = [
  { label: "Business Details", nested: false },
  {
    label: "Business Risk Horizon",
    nested: false,
    expanded: true,
    children: [
      { label: "Score", active: true },
      { label: "Risk Domains" },
      { label: "Data Integrity" },
      { label: "Fraud & Integrity" },
      { label: "Third-Party & Ecosystem" },
      { label: "Compliance & Regulatory" },
      { label: "Financial Stability & Health", tall: true },
      { label: "Operational" },
    ],
  },
];

const domainCards: DomainCard[] = [
  {
    title: "Business Model",
    description:
      "Multiple directors share the same registered address across 3 entities in the network.",
    score: 33,
    risk: "Low Risk",
  },
  {
    title: "Financial Health",
    description:
      "Multiple directors share the same registered address across 3 entities in the network.",
    score: 88,
    risk: "High Risk",
  },
  {
    title: "Fraud & Financial Crimes",
    description:
      "Multiple directors share the same registered address across 3 entities in the network.",
    score: 20,
    risk: "Very Low Risk",
  },
  {
    title: "Governance & Compliance",
    description:
      "Multiple directors share the same registered address across 3 entities in the network.",
    score: 50,
    risk: "Medium Risk",
  },
  {
    title: "Third-Party & Market",
    description:
      "Multiple directors share the same registered address across 3 entities in the network.",
    score: 50,
    risk: "Medium Risk",
  },
];

const signalFilters = [
  { label: "All Impact", count: "42", active: true },
  { label: "Negative", count: "15" },
  { label: "Positive", count: "25" },
  { label: "Neutral", count: "2" },
];

const signalRows = domainCards.map((domain) => ({
  title: domain.title,
  score: domain.score,
  risk: domain.risk,
}));

function riskTagClass(risk: RiskLabel): string {
  switch (risk) {
    case "High Risk":
      return styles.gaugeTagHigh;
    case "Medium Risk":
      return styles.gaugeTagMedium;
    default:
      return styles.gaugeTagLow;
  }
}

function DomainCardView({ card, fixedWidth = false }: { card: DomainCard; fixedWidth?: boolean }) {
  return (
    <article className={`${styles.domainCard} ${fixedWidth ? styles.domainCardFixed : ""}`}>
      <ScoreGauge
        score={card.score}
        risk={toGaugeRisk(card.risk)}
        label={card.risk}
        size="compact"
        className={styles.domainGauge}
      />
      <div className={styles.domainTextCol}>
        <h4 className={styles.domainTitle}>{card.title}</h4>
        <p className={styles.domainDesc}>{card.description}</p>
        <p className={styles.domainWeight}>Weight: Medium</p>
      </div>
    </article>
  );
}

export function ViewResults() {
  return (
    <div className={styles.viewResults} data-node-id="3318:39647">
      <aside className={styles.sidebar} data-node-id="3318:39648">
        <nav className={styles.sidebarNav} aria-label="Primary">
          <div className={styles.sidebarTop}>
            <button type="button" className={styles.sidebarBack} aria-label="Go back">
              <FontAwesomeIcon icon="arrow-left" size={16} color="var(--text-on-dark-subdued)" />
            </button>
          </div>

          <div className={styles.sidebarMain}>
            <div className={styles.navGroup}>
              <button type="button" className={styles.navItem} aria-label="Analytics">
                <span className={styles.navIcon}>
                  <FontAwesomeIcon icon="chart-mixed" size={16} color="var(--text-on-dark-subdued)" />
                </span>
              </button>
              <button
                type="button"
                className={`${styles.navItem} ${styles.navItemActive}`}
                aria-label="Verification"
                aria-current="page"
              >
                <span className={styles.navIcon}>
                  <FontAwesomeIcon icon="badge-check" style="solid" size={16} color="var(--text-on-dark)" />
                </span>
              </button>
              <button type="button" className={styles.navItem} aria-label="History">
                <span className={styles.navIcon}>
                  <FontAwesomeIcon icon="clock-rotate-left" size={16} color="var(--text-on-dark-subdued)" />
                </span>
              </button>
              <button type="button" className={styles.navItem} aria-label="Database">
                <span className={styles.navIcon}>
                  <FontAwesomeIcon icon="database" size={16} color="var(--text-on-dark-subdued)" />
                </span>
              </button>
              <button type="button" className={styles.navItem} aria-label="Uploads">
                <span className={styles.navIcon}>
                  <FontAwesomeIcon icon="folder-arrow-up" size={16} color="var(--text-on-dark-subdued)" />
                </span>
              </button>
            </div>
          </div>

          <div className={styles.sidebarBottom}>
            <div className={styles.sidebarBottomIcons}>
              <button type="button" className={styles.navItem} aria-label="Help">
                <span className={styles.navIcon}>
                  <FontAwesomeIcon icon="circle-question" size={16} color="var(--text-on-dark-subdued)" />
                </span>
              </button>
              <button type="button" className={styles.navItem} aria-label="Settings">
                <span className={styles.navIcon}>
                  <FontAwesomeIcon icon="cog" size={16} color="var(--text-on-dark-subdued)" />
                </span>
              </button>
            </div>
            <div className={styles.avatar}>
              <span className={styles.avatarLetter}>J</span>
            </div>
          </div>
        </nav>

        <button type="button" className={styles.sidebarToggle} aria-label="Collapse sidebar">
          <FontAwesomeIcon icon="chevrons-right" size={16} color="var(--text-on-dark)" />
        </button>
      </aside>

      <div className={styles.screen} data-node-id="3318:39651">
        <div className={styles.resultsPage} data-node-id="3318:39652">
          <header className={styles.topNav} data-node-id="3318:39653">
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <button type="button" className={styles.breadcrumbLink}>
                Business Verification for Global Logistics Inc
              </button>
              <span className={styles.breadcrumbSep} aria-hidden>
                <FontAwesomeIcon icon="chevron-right" size={11} color="var(--icon-grey)" />
              </span>
              <span className={`${styles.breadcrumbLink} ${styles.breadcrumbCurrent}`}>
                Risk Horizon Report
              </span>
            </nav>
            <button type="button" className={styles.downloadBtn}>
              <FontAwesomeIcon icon="arrow-down-to-line" size={20} />
              Download
            </button>
          </header>

          <div className={styles.body} data-node-id="3318:39667">
            <aside className={styles.leftPanel} data-node-id="3318:39668">
              <div className={styles.menuLabel}>Contents</div>
              <div className={styles.menuList}>
                {contentsNav.map((item) =>
                  item.children ? (
                    <div key={item.label}>
                      <div className={styles.anchorTab}>
                        <span>{item.label}</span>
                        <span className={styles.anchorTabExpand}>
                          <FontAwesomeIcon icon="chevron-up" size={11} color="var(--icon-action)" />
                        </span>
                      </div>
                      {item.children.map((child) => (
                        <div key={child.label} className={styles.nestedItem}>
                          <div
                            className={`${styles.treeLine} ${child.tall ? styles.treeLineTall : ""}`}
                          />
                          <div
                            className={`${styles.anchorTab} ${styles.nestedTab} ${
                              child.active ? styles.anchorTabActive : ""
                            }`}
                          >
                            {child.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div key={item.label} className={styles.anchorTab}>
                      {item.label}
                    </div>
                  ),
                )}
              </div>
            </aside>

            <main className={styles.modules} data-node-id="3318:39720">
              <button type="button" className={styles.backLink} data-node-id="3318:39721">
                <FontAwesomeIcon icon="arrow-left" style="solid" size={11} color="#172d2d" />
                Back to Business Report
              </button>

              <section className={styles.heroSection} data-node-id="3318:39722">
                <div className={styles.heroHeader}>
                  <h1 className={styles.heroTitle}>Global Logistics Inc</h1>
                  <div className={styles.heroLocation}>
                    <FontAwesomeIcon icon="location-dot" size={9} />
                    <span>Redmond, United States</span>
                  </div>
                </div>
                <div className={styles.heroDetails}>
                  <div className={styles.heroRow}>
                    <div className={styles.dataField}>
                      <div className={styles.dataLabel}>Transaction ID</div>
                      <div className={styles.dataValue}>66e8ac6b-9bf2-4abe-8db6-667ad353164a</div>
                    </div>
                    <div className={styles.dataField}>
                      <div className={styles.dataLabel}>Date</div>
                      <div className={styles.dataValue}>15 Jul 2025, 5:35 PM</div>
                    </div>
                  </div>
                </div>
              </section>

              <section className={styles.card} data-node-id="3318:39807">
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>Business Details</h2>
                  <button type="button" className={styles.collapseBtn} aria-label="Collapse section">
                    <FontAwesomeIcon icon="chevron-down" size={16} />
                  </button>
                </div>
              </section>

              <section className={`${styles.card} ${styles.riskInsights}`} data-node-id="3318:40148">
                <div className={styles.cardHeader} data-node-id="3318:40149">
                  <h2 className={styles.cardTitle}>Business Risk Horizon</h2>
                </div>

                <div className={styles.riskContent} data-node-id="3318:40154">
                  <div className={styles.riskLayout} data-node-id="3318:40156">
                    <div className={styles.scoreColumn} data-node-id="3318:40157">
                      <div className={styles.scoreGaugeBlock}>
                        <ScoreGauge
                          score={50}
                          risk="medium"
                          label="Medium Risk"
                          scale={191 / 227}
                          className={styles.mainGauge}
                        />
                        <button type="button" className={styles.outlineBtn}>
                          <FontAwesomeIcon icon="list" size={16} />
                          See score breakdown
                        </button>
                      </div>

                      <div className={styles.scoreSummary}>
                        <div className={styles.scoreSummaryTop}>
                          <div className={styles.labelRow}>
                            <span>Business Risk Horizon Score</span>
                            <FontAwesomeIcon icon="circle-question" size={16} color="var(--icon-action)" />
                          </div>
                          <p className={styles.summaryText}>
                            Global Logistics Inc shows concerning risk posture across 5 evaluated
                            domains. 12 negative signals detected out of 27 total signals evaluated.
                          </p>
                        </div>

                        <div className={styles.impactRow}>
                          <div className={styles.impactStat}>
                            <div className={styles.impactValue}>15</div>
                            <div className={`${styles.impactLabel} ${styles.impactLabelNegative}`}>
                              <span>Negative Impact</span>
                              <FontAwesomeIcon icon="arrow-trend-down" size={11} color="var(--icon-red)" />
                            </div>
                          </div>
                          <div className={styles.impactStat}>
                            <div className={styles.impactValue}>25</div>
                            <div className={`${styles.impactLabel} ${styles.impactLabelPositive}`}>
                              <span>Positive Impact</span>
                              <FontAwesomeIcon icon="arrow-trend-up" size={11} color="var(--icon-green)" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={styles.domainsColumn} data-node-id="3318:40275">
                      <div className={styles.domainGrid}>
                        <div className={styles.domainRow}>
                          <DomainCardView card={domainCards[0]} />
                          <DomainCardView card={domainCards[1]} />
                        </div>
                        <div className={styles.domainRow}>
                          <DomainCardView card={domainCards[2]} />
                          <DomainCardView card={domainCards[3]} />
                        </div>
                        <div className={styles.domainRow}>
                          <DomainCardView card={domainCards[4]} fixedWidth />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.signalsSection} data-node-id="3318:40915">
                  <div className={styles.signalsContent}>
                    <div className={styles.divider} />

                    <div className={styles.signalsHeader}>
                      <h3 className={styles.signalsTitle}>Signals</h3>
                      <div className={styles.filtersRow}>
                        <div className={styles.filterTags}>
                          {signalFilters.map((filter) => (
                            <div
                              key={filter.label}
                              className={`${styles.nestedTag} ${
                                filter.active ? styles.nestedTagActive : ""
                              }`}
                            >
                              <span>{filter.label}</span>
                              <span
                                className={`${styles.tagCount} ${
                                  filter.active ? styles.tagCountActive : styles.tagCountDefault
                                }`}
                              >
                                {filter.count}
                              </span>
                            </div>
                          ))}
                        </div>
                        <button type="button" className={styles.filterDropdown}>
                          Filter
                          <FontAwesomeIcon icon="chevron-down" size={16} color="var(--icon-action)" />
                        </button>
                        <button type="button" className={styles.sortDropdown}>
                          Sort
                          <FontAwesomeIcon icon="chevron-down" size={11} color="var(--icon-action)" />
                        </button>
                      </div>
                    </div>

                    <div className={styles.signalsTable}>
                      {signalRows.map((row) => (
                        <div key={row.title} className={styles.tableRow}>
                          <span className={styles.rowLabel}>{row.title}</span>
                          <div className={styles.rowMeta}>
                            <div className={styles.rowScoreGroup}>
                              <span className={styles.rowScore}>{row.score}</span>
                              <span className={`${styles.gaugeTag} ${riskTagClass(row.risk)}`}>
                                {row.risk}
                              </span>
                            </div>
                            <span className={styles.rowChevron}>
                              <FontAwesomeIcon icon="chevron-down" size={16} color="var(--icon-action)" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewResults;
