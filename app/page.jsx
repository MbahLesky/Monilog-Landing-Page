import Link from 'next/link';
import DotField from '../components/DotField';
import HeroVideo from '../components/HeroVideo';
import Icon from '../components/Icon';
import SiteHeader from '../components/SiteHeader';
import StructuredData from '../components/StructuredData';
import WebScreens from '../components/WebScreens';
import {
  apkDownloadUrl,
  appVersion,
  chatApps,
  chatWays,
  faqs,
  importSteps,
  mainFeatures,
  mobilePoints,
  moreFeatures,
  steps,
  webAppUrl,
  webPoints
} from '../lib/landingContent';
import s from './landing.module.css';

export const metadata = { alternates: { canonical: '/' } };

function Points({ items }) {
  return (
    <ul className={s.points}>
      {items.map((item) => (
        <li key={item}><Icon name="check" /><span>{item}</span></li>
      ))}
    </ul>
  );
}

function IconBox({ name }) {
  return <span className={s.iconBox}><Icon name={name} /></span>;
}

function PrivacyPoint({ icon, title, children }) {
  return (
    <div className={s.iconRow}>
      <IconBox name={icon} />
      <div><h3>{title}</h3><p>{children}</p></div>
    </div>
  );
}

export default function Home() {
  return (
    <div className={s.page}>
      <StructuredData />
      <SiteHeader />

      <main>
        <section id="top" className={s.hero}>
          <DotField tone="light" className={s.dots} />
          <div className={`${s.wrap} ${s.heroText}`}>
            <p className={s.question}>Do you know how much is in each of your accounts right now?</p>
            <h1>Track your income and expenses <span>in under 30 seconds</span></h1>
            <p className={s.lead}>Cash, bank and Mobile Money, all in one free app.</p>
            <div className={s.actions}>
              <a href={apkDownloadUrl} download className={`${s.button} ${s.primary}`}>Download for Android</a>
              <a href={webAppUrl} className={`${s.button} ${s.secondary}`}>Open web app</a>
            </div>
            <p className={s.version}>Latest Android version: {appVersion}</p>
            <ul className={s.facts}>
              {['Free', 'Works without internet', 'English and French'].map((fact) => (
                <li key={fact}><Icon name="check" size={18} />{fact}</li>
              ))}
            </ul>
          </div>
          <HeroVideo />
        </section>

        <section id="ways" className={s.tinted}>
          <DotField tone="quiet" className={s.dots} />
          <div className={`${s.wrap} ${s.ways}`}>
            <div className={s.chat}>
              <div className={s.heading}>
                <h2>Ways to use Moniilog</h2>
                <p className={s.lead}>
                  Record and check your money in a chat, in the mobile app or in your browser. Use one, or all of them.
                </p>
              </div>
              <div className={s.chatApps}>
                <h3>In your chat apps</h3>
                <ul>
                  {chatApps.map(({ name, icon, live }) => (
                    <li key={name}>
                      <IconBox name={icon} />
                      {name}
                      <span className={live ? s.tagLive : s.tagSoon}>{live ? 'Available now' : 'Coming soon'}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <ol className={s.cards}>
                {chatWays.map(({ title, text, image, alt }, i) => (
                  <li key={title}>
                    <img src={image} alt={alt} width="900" height="1000" loading="lazy" />
                    <div><h4><span>{i + 1}.</span> {title}</h4><p>{text}</p></div>
                  </li>
                ))}
              </ol>
              <p className={s.promise}>Moniilog shows you what it understood. Nothing is saved until you say yes.</p>
            </div>

            <div className={`${s.split} ${s.centered}`}>
              <img
                src="/landing/home.jpg"
                alt="Home screen of the Moniilog mobile app, with the balance, accounts and recent transactions"
                width="900"
                height="1893"
                loading="lazy"
                className={s.phone}
              />
              <div className={s.stack}>
                <div className={s.subheading}>
                  <h3>On your phone, with the mobile app</h3>
                  <p className={s.lead}>For Android. Latest version: {appVersion}.</p>
                </div>
                <Points items={mobilePoints} />
              </div>
            </div>

            <div className={s.web}>
              <div className={s.split}>
                <div className={s.subheading}>
                  <h3>In your browser, with the web app</h3>
                  <p className={s.lead}>
                    Open <a href={webAppUrl}>web.moniilog.com</a> on a computer, an iPhone or any other phone.
                  </p>
                </div>
                <Points items={webPoints} />
              </div>
              <WebScreens />
            </div>
          </div>
        </section>

        <section id="how">
          <div className={`${s.wrap} ${s.section}`}>
            <h2>How it works</h2>
            <ol className={s.steps}>
              {steps.map(({ title, text }, i) => (
                <li key={title}><span aria-hidden="true">{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className={s.ruled}>
          <div className={`${s.wrap} ${s.section}`}>
            <h2>What you can do with Moniilog</h2>
            <div className={s.features}>
              {mainFeatures.map(({ title, text, image, alt }) => (
                <article key={title}>
                  <img src={image} alt={alt} width="900" height="1075" loading="lazy" />
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
            <ul className={s.more}>
              {moreFeatures.map(({ icon, title, text, soon }) => (
                <li key={title} className={s.iconRow}>
                  <IconBox name={icon} />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    {soon ? <span className={s.tagSoon}>Coming soon</span> : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="import" className={s.tinted}>
          <DotField tone="quiet" className={s.dots} />
          <div className={`${s.wrap} ${s.import}`}>
            <div className={`${s.split} ${s.bottom}`}>
              <div className={s.stack}>
                <div className={s.heading}>
                  <h2>Bring your records from Google Sheets</h2>
                  <p className={s.lead}>If you already track your money in a sheet, you do not have to start again.</p>
                </div>
                <ol className={s.importSteps}>
                  {importSteps.map((step, i) => (
                    <li key={step}><strong>{i + 1}.</strong><span>{step}</span></li>
                  ))}
                </ol>
              </div>
              <div className={s.soonCard}>
                <span className={s.tagSoon}>Coming soon</span>
                <h3>Any Excel file or sheet, in any layout</h3>
                <p>Moniilog will read your file with AI and arrange it for you. You check it before anything is saved.</p>
              </div>
            </div>
            <img
              src="/landing/web-import.jpg"
              alt="Import screen of the Moniilog web app, asking for a CSV file"
              width="1520"
              height="302"
              loading="lazy"
              className={s.importScreen}
            />
          </div>
        </section>

        <section id="privacy">
          <div className={`${s.wrap} ${s.padded} ${s.split} ${s.centered} ${s.privacy}`}>
            <div className={s.privacyPoints}>
              <h2>Moniilog never touches your money</h2>
              <PrivacyPoint icon="shield" title="It only knows what you record">
                It does not connect to your bank or Mobile Money, and it cannot send or withdraw anything.
              </PrivacyPoint>
              <PrivacyPoint icon="lock" title="You can lock the app">
                Your records are not sold and are not used for advertising.
              </PrivacyPoint>
              <PrivacyPoint icon="trash" title="You can delete your data">
                Start again at zero, or delete your account, in the app settings.{' '}
                <Link href="/data-deletion">See how</Link>.
              </PrivacyPoint>
            </div>
            <figure className={s.founder}>
              <DotField tone="dark" className={s.dots} />
              <blockquote>
                Many of us keep money in cash, in the bank and on Mobile Money, then wonder where it went. I built
                Moniilog to show you, in very little time and without several apps.
              </blockquote>
              <figcaption><strong>Lespa</strong><span>Founder of Moniilog</span></figcaption>
            </figure>
          </div>
        </section>

        <section id="questions" className={s.ruled}>
          <div className={`${s.wrap} ${s.padded} ${s.split} ${s.questions}`}>
            <h2>Questions</h2>
            <div className={s.faqs}>
              {faqs.map(({ q, a }) => (
                <details key={q}>
                  <summary>{q}<Icon name="plus" /></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div id="get" className={s.get}>
        <DotField tone="dark" className={s.dots} />
        <div className={`${s.wrap} ${s.getInner}`}>
          <h2>Know where your money goes</h2>
          <div className={s.getAction}>
            <a href={apkDownloadUrl} download className={`${s.button} ${s.bright}`}>Download for Android, free</a>
            <p>Latest version: {appVersion}</p>
          </div>
          <footer>
            <span>© 2026 Moniilog</span>
            <a href="mailto:mbahlesky4@gmail.com">Contact</a>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/data-deletion">Delete your data</Link>
          </footer>
        </div>
      </div>
    </div>
  );
}
