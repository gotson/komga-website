import React from 'react'
import clsx from 'clsx'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import HomepageFeatures from '@site/src/components/HomepageFeatures'

import styles from './index.module.css'
import Translate from '@docusaurus/Translate'

function HomepageHeader () {
    const { siteConfig } = useDocusaurusContext()
    return (
        <header className={clsx('hero', styles.heroBanner)}>
            <div className="container">
                <img src="img/logo.svg" width="300px"/>
                <h1 className="hero__title">{siteConfig.title}</h1>
                <p className="hero__subtitle">
                    <Translate
                        id="homepage.tagline"
                        description="The homepage hero tagline">
                        A media server for your comics, mangas, BDs, magazines and eBooks
                    </Translate>
                </p>
                <div className={styles.buttons}>
                    <Link
                        className="button button--primary button--lg margin--sm"
                        to="/docs/introduction">
                        <Translate
                            id="homepage.getStarted.linkLabel"
                            description="Home page link to docs section">
                            Get Started
                        </Translate>
                    </Link>
                    <Link
                        className="button button--primary button--lg margin--sm"
                        to="/blog"
                    >
                        <Translate
                            id="homepage.announcements.linkLabel"
                            description="Home page link to announcements section">Announcements</Translate>
                    </Link>
                </div>
            </div>
        </header>
    )
}

export default function Home () {
    return (
        <Layout>
            <HomepageHeader/>
            <main>
                <HomepageFeatures/>
            </main>
        </Layout>
    )
}
