import LegalPage from '../../components/LegalPage';

export const metadata = {
  title: 'Privacy Policy',
  alternates: { canonical: '/privacy' },
  description:
    'How Moniilog collects, uses, stores, and deletes your information across the Android app, the web app, and the WhatsApp bot.'
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="28 December 2026"
      summary="Moniilog is a personal finance tracker. This policy explains what information we collect, why we collect it, where it is stored, and how you can get it back or delete it — across the Android app, the web app, and the Moniilog WhatsApp bot."
    >
      <h2 id="who-we-are">1. Who we are</h2>
      <p>
        Moniilog (&ldquo;Moniilog&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is an
        offline-first personal and small-business finance tracker.
        This policy covers every Moniilog surface:
      </p>
      <ul>
        <li>the Moniilog <strong>Android app</strong>;</li>
        <li>the Moniilog <strong>web app</strong>;</li>
        <li>the Moniilog <strong>WhatsApp bot</strong>, which lets you log and query transactions by chat;</li>
        <li>this <strong>website</strong>.</li>
      </ul>
      <p>
        For anything in this policy, contact{' '}
        <a href="mailto:mbahlesky4@gmail.com">mbahlesky4@gmail.com</a>.
      </p>

      <h2 id="short-version">2. The short version</h2>
      <div className="callout">
        <ul>
          <li>Your financial records are yours. We do not sell them, rent them, or use them for advertising.</li>
          <li>Moniilog works offline: entries are written to your device first.</li>
          <li>If you create an account and sign in, your records are synced to our online database, hosted by Supabase, so they appear on your other devices and in WhatsApp.</li>
          <li>The WhatsApp bot only reads what you send to it, and only records for numbers linked to an account.</li>
          <li>The bot uses Google&rsquo;s Gemini AI to understand your messages, voice notes and receipt photos. <a href="#ai">See what is sent to Google.</a></li>
          <li>You can export your data, reset it, or delete your account at any time in the app.</li>
        </ul>
      </div>

      <h2 id="what-we-collect">3. What we collect</h2>

      <h3>3.1 Information you give us</h3>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Where it comes from</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Account details</strong> — email address, display name, profile photo, and phone number if you add one</td>
              <td>Signing up with email or Google, or adding your phone number in the app</td>
            </tr>
            <tr>
              <td><strong>Financial records</strong> — transaction amounts, dates, categories, notes, account names and balances, transfers, budgets, repeating transactions</td>
              <td>Entries you create in the app, import from CSV, or send to the WhatsApp bot</td>
            </tr>
            <tr>
              <td><strong>Preferences</strong> — currency, language, theme, reminder settings, categories</td>
              <td>Onboarding and settings</td>
            </tr>
            <tr>
              <td><strong>What you send to the WhatsApp bot</strong> — your WhatsApp phone number, your text messages, your voice notes, and your receipt photos with their captions</td>
              <td>Messaging the bot</td>
            </tr>
            <tr>
              <td><strong>Early sign-up details</strong> — your email address, an invite code if you used one, and the agreement you accepted</td>
              <td>The sign-up, waitlist, and feedback forms this website used to have</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>3.2 Information collected automatically</h3>
      <ul>
        <li>
          <strong>Diagnostics.</strong> Crash reports and performance data (Firebase Crashlytics and
          Performance Monitoring), including device model, operating system version, and app version.
        </li>
        <li>
          <strong>Usage events.</strong> In the Android app, actions such as &ldquo;transaction
          created&rdquo; (Firebase Analytics). When you are signed in, these are linked to your
          account id, not to your name or email. On this website and in the web app, page views
          (Vercel Analytics). None of these include your financial figures.
        </li>
        <li>
          <strong>Notification id.</strong> The Android app gets an id for your device from Firebase
          Cloud Messaging, the service that delivers notifications.
        </li>
        <li>
          <strong>Server logs.</strong> Our services record technical logs — timestamps, error
          messages, and, for the WhatsApp bot, the sending phone number when a message fails to
          process. Logs are kept for troubleshooting and rotate out over time.
        </li>
      </ul>
      <p>
        We do <strong>not</strong> collect your contacts, your location, or your bank or mobile money
        PINs and passwords. The app does not look through your photos or read the SMS on your phone.
        We only get a photo or the text of an SMS if you choose to send it. Moniilog never connects to
        your bank or mobile money account: every figure comes from something you typed, imported, or
        sent.
      </p>
      <p>
        From version 1.7.0 of the Android app, you can share a Mobile Money SMS to Moniilog. The app
        reads that one message on your phone and saves the amount, fee, date, name, and transaction ID
        as a record. It does not save the phone number or the balance in the message.
      </p>

      <h2 id="how-we-use-it">4. How we use your information</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Purpose</th>
              <th>Data used</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Run the product — store your ledger, compute balances and analytics, sync between your devices</td>
              <td>Account details, financial records, preferences</td>
            </tr>
            <tr>
              <td>Answer your WhatsApp messages and write the entries they describe</td>
              <td>WhatsApp phone number, messages, voice notes, receipt photos, and the account and category names needed to understand a correction</td>
            </tr>
            <tr>
              <td>Identify which Moniilog account a WhatsApp number belongs to</td>
              <td>Phone number, account id</td>
            </tr>
            <tr>
              <td>Fix crashes and improve the app</td>
              <td>Diagnostics, usage events, server logs</td>
            </tr>
            <tr>
              <td>Keep early sign-up records until they are removed</td>
              <td>Email address, invite code, agreement acceptance</td>
            </tr>
            <tr>
              <td>Keep the service secure and prevent abuse</td>
              <td>Account details, server logs</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        We rely on your consent (which you can withdraw) and on the necessity of processing to
        provide a service you asked for. We do not use your data for advertising or automated
        decision-making, and we never sell it.
      </p>

      <h2 id="whatsapp">5. The WhatsApp bot</h2>
      <p>
        Moniilog offers an optional WhatsApp bot built on the WhatsApp Business Platform (Meta&rsquo;s
        Cloud API). Using it is entirely voluntary — the app works fully without it.
      </p>
      <ul>
        <li>
          <strong>You opt in by linking your number.</strong> The bot only records for phone numbers
          that are linked to a Moniilog account. Any other number gets a message explaining how to
          link. We do not save its message, or open its voice notes and photos.
        </li>
        <li>
          <strong>We only see messages you send to the bot.</strong> We have no access to any other
          WhatsApp conversation, to your contacts, or to your WhatsApp profile beyond the phone
          number that messages us.
        </li>
        <li>
          <strong>What happens to a message.</strong> The bot works out the amount, date, category, and
          account, then shows you the entry. It is saved to your records only after you say yes. A
          short description, taken from your words or your receipt, is saved with it. We do not keep a
          separate transcript of your chat.
        </li>
        <li>
          <strong>Voice notes and photos.</strong> We download the file from WhatsApp to read it and
          do not save it in our database. Only the entry you confirm is kept.
        </li>
        <li>
          <strong>Entries waiting for your answer.</strong> An entry you have not confirmed can be
          saved for 15 minutes. After you save one, we keep a temporary copy so you can correct it by
          chat for an hour. A temporary copy is removed or replaced the next time you use the bot
          after that.
        </li>
        <li>
          <strong>Replies.</strong> Replies are delivered through Meta&rsquo;s WhatsApp Business
          Platform, so Meta processes them under its own terms and privacy policy. Messages in
          WhatsApp are end-to-end encrypted in transit between you and the WhatsApp Business
          Platform.
        </li>
        <li>
          <strong>We never message you first.</strong> The bot only ever replies to a message you
          send. We do not send marketing, promotions, or newsletters over WhatsApp.
        </li>
        <li>
          <strong>Stopping.</strong> Stop messaging the bot at any time, disconnect WhatsApp in the app settings, or block the
          number in WhatsApp. Unlinking does not delete your ledger — see{' '}
          <a href="/data-deletion">deleting your data</a>.
        </li>
      </ul>

      <h3 id="ai">Google&rsquo;s Gemini AI</h3>
      <p>
        People write and speak in many ways, so the bot uses Gemini, an AI service from Google, to
        understand them. When you use the bot, we may send Google:
      </p>
      <ul>
        <li>the text of your message;</li>
        <li>your voice note, or your receipt photo and its caption;</li>
        <li>
          when you write just after the bot has shown you an entry: that entry, and the names of your
          accounts and categories, so it can tell what you want to change.
        </li>
      </ul>
      <p>
        We do not send Google your phone number, your name, your email address, or your balances as
        part of this, unless they appear in what you send. Simple commands you type, such as{' '}
        <em>balance</em> or <em>undo</em>, are read by our own code.
      </p>
      <div className="callout">
        <p>
          Google handles this content under its{' '}
          <a href="https://ai.google.dev/gemini-api/terms">Gemini API terms</a>. Google may keep it,
          use it to improve its products, and have people review it. Do not send the bot PINs,
          passwords, card numbers, or a photo showing anything you want to keep private. If you prefer
          not to use Gemini, record in the app instead: the app does not send your records to it.
        </p>
      </div>

      <h2 id="where-stored">6. Where your data is stored</h2>
      <p>
        Moniilog is offline-first. Entries are written to storage on your own device (the Android
        app&rsquo;s local database, or your browser&rsquo;s storage on the web) and work with no
        connection at all. If you are signed in, that data is also synced to the cloud so it reaches
        your other devices and the WhatsApp bot.
      </p>
      <p>
        Your login and your online records are held by Supabase, in a database in Ireland, in the
        European Union. Each account&rsquo;s records are stored under its own user id and protected by
        database security rules so that one account cannot read another&rsquo;s data. The other
        providers below may process data in other countries, including the United States.
      </p>

      <h2 id="sharing">7. Who else processes your data</h2>
      <p>
        We do not sell your personal information and we do not share it with advertisers. We use a small number of service providers to run Moniilog. Each one handles data under its own
        terms with us:
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>What it does for Moniilog</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Supabase</td>
              <td>Login, online database and sync, running the WhatsApp bot, and storing early sign-up records</td>
            </tr>
            <tr>
              <td>Google (Gemini)</td>
              <td>Understanding the messages, voice notes and receipt photos you send to the bot</td>
            </tr>
            <tr>
              <td>Google (Sign-in, Firebase)</td>
              <td>&ldquo;Continue with Google&rdquo;, and in the Android app, crash reports, performance, analytics and notifications</td>
            </tr>
            <tr>
              <td>Meta Platforms (WhatsApp Business Platform)</td>
              <td>Delivering messages between you and the Moniilog bot</td>
            </tr>
            <tr>
              <td>Vercel</td>
              <td>Hosting this website and the web app, plus page analytics</td>
            </tr>
            </tbody>
        </table>
      </div>
      <p>
        We may also disclose information where the law requires it, or where it is necessary to
        investigate abuse or protect the safety of our users.
      </p>

      <h2 id="retention">8. How long we keep it</h2>
      <ul>
        <li><strong>Your ledger and account:</strong> kept until you reset your data or delete your account.</li>
        <li><strong>Voice notes and receipt photos:</strong> not saved in our database. WhatsApp and Google may keep copies under their own terms.</li>
        <li><strong>Local device data:</strong> stays on your device until you clear it, reset the app data, or uninstall the app.</li>
        <li><strong>Server and diagnostic logs:</strong> kept for a short troubleshooting window and then rotated out.</li>
        <li><strong>Early sign-up records:</strong> removed once they are no longer needed, or when you ask.</li>
      </ul>

      <h2 id="your-rights">9. Your choices and rights</h2>
      <ul>
        <li><strong>Access and export.</strong> Export your transactions to CSV, or take a full local backup, from the app&rsquo;s data settings.</li>
        <li><strong>Correct.</strong> Edit or delete any entry in the app, or send <em>edit</em> and <em>undo</em> to the WhatsApp bot.</li>
        <li><strong>Delete.</strong> Use <em>Reset my data</em> or <em>Delete account</em> in the app settings, or ask us to do it — see <a href="/data-deletion">Delete your data</a>.</li>
        <li><strong>Withdraw consent.</strong> Sign out to stop syncing, disconnect WhatsApp in the app settings, or stop using Moniilog entirely.</li>
        <li><strong>Complain.</strong> If you are unhappy with how we handle your data, write to us first — we would rather fix it directly.</li>
      </ul>
      <p>
        Depending on where you live, you may also have rights to object to or restrict processing, and
        to receive your data in a portable format. Email us and we will honour those requests.
      </p>

      <h2 id="security">10. Security</h2>
      <ul>
        <li>All traffic between the apps, the bot, and our services runs over HTTPS.</li>
        <li>Cloud records are stored per account and protected by database security rules.</li>
        <li>Incoming WhatsApp webhooks are cryptographically verified, so only genuine messages from the WhatsApp Business Platform are processed.</li>
        <li>Access to production credentials is limited to the people who operate the service.</li>
      </ul>
      <p>
        No system is perfectly secure, so please keep your own backups
        using the export feature, and do not rely on Moniilog as your only financial record.
      </p>

      <h2 id="children">11. Children</h2>
      <p>
        Moniilog is not directed at children under 16, and we do not knowingly collect their data. If
        you believe a child has given us personal information, contact us and we will delete it.
      </p>

      <h2 id="changes">12. Changes to this policy</h2>
      <p>
        We will update this page when our practices change, and we will change the &ldquo;last
        updated&rdquo; date at the top. If a change is significant, we will say so
        on this website. Continuing to use Moniilog after an update means you accept the revised policy.
      </p>

      <h2 id="contact">13. Contact us</h2>
      <p>
        Questions, requests, or complaints about privacy:{' '}
        <a href="mailto:mbahlesky4@gmail.com">mbahlesky4@gmail.com</a>. We aim to reply within seven
        days.
      </p>
    </LegalPage>
  );
}
