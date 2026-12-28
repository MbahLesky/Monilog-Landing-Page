import LegalPage from '../../components/LegalPage';

export const metadata = {
  title: 'Delete your data',
  alternates: { canonical: '/data-deletion' },
  description:
    'How to delete your Moniilog data — on your device, in the cloud, and for the WhatsApp bot — and how to request full account deletion.'
};

export default function DataDeletionPage() {
  return (
    <LegalPage
      title="Delete your data"
      updated="28 December 2026"
      summary="You can erase your records or your whole account yourself, in the app. You can also ask us to do it. Here is how, and what happens after."
    >
      <h2 id="in-the-app">1. Delete it yourself in the app</h2>
      <p>Both choices are in <em>Settings</em>, in the Android app (version 1.5.0 or later) and in the web app:</p>
      <ul>
        <li>
          <strong>Reset my data</strong> erases your transactions, transfers, budgets and repeating
          transactions. Accounts and categories go back to the start, at 0. If you are signed in, this
          also erases them online. You stay signed in and your settings stay.
        </li>
        <li>
          <strong>Delete account</strong> erases your login and everything you recorded, and disconnects
          WhatsApp.
        </li>
      </ul>
      <div className="callout">
        <p>You cannot undo either one. Download a backup first if you want to keep a copy.</p>
      </div>

      <h2 id="whatsapp">2. Stop using the WhatsApp bot</h2>
      <ul>
        <li>Simply stop messaging it — the bot never messages you first.</li>
        <li>
          Send <em>undo</em> to remove the entry you just logged, or delete any entry from the app.
        </li>
        <li>
          To unlink your number so the bot no longer recognises it, open <em>Settings</em> in the app and
          disconnect WhatsApp. If you cannot, email us from your account&rsquo;s email address with the
          subject <strong>&ldquo;Unlink my WhatsApp number&rdquo;</strong>.
        </li>
      </ul>

      <h2 id="full-deletion">3. Ask us to delete your account instead</h2>
      <p>
        If you cannot open the app, email <a href="mailto:mbahlesky4@gmail.com?subject=Delete%20my%20Moniilog%20data">
          mbahlesky4@gmail.com
        </a>{' '}
        with the subject <strong>&ldquo;Delete my Moniilog data&rdquo;</strong>, sent from the email
        address on your Moniilog account. Include your WhatsApp number if you used the bot, so we can
        find the link record.
      </p>
      <p>We verify that the request comes from the account holder, then delete:</p>
      <ul>
        <li>your login (email, name, profile photo, phone number);</li>
        <li>every record stored under your user id — transactions, accounts, categories, transfers, settings, and notification preferences;</li>
        <li>the link between your WhatsApp number and your account;</li>
        <li>your early sign-up record, and your email address on the waitlist, if you had one.</li>
      </ul>
      <p>
        We confirm by email once it is done, normally within <strong>30 days</strong>. Deletion is
        permanent — we cannot restore the data afterwards, so export a CSV or a local backup first if
        you want to keep a copy.
      </p>

      <h2 id="what-remains">4. What may remain afterwards</h2>
      <ul>
        <li>
          <strong>Backups.</strong> Residual copies can persist in our providers&rsquo; routine
          backups for a short period before they expire.
        </li>
        <li>
          <strong>Usage events.</strong> Records of actions in the Android app, such as
          &ldquo;transaction created&rdquo;, stay in Firebase Analytics until they expire. They carry
          an account id, but not your name, email, or amounts.
        </li>
        <li>
          <strong>What Google&rsquo;s Gemini AI received.</strong> Google may keep what the WhatsApp
          bot sent to it, under <a href="/privacy#ai">its own terms</a>.
        </li>
        <li>
          <strong>Technical logs.</strong> Server logs rotate out on their own schedule.
        </li>
        <li>
          <strong>Anything on your own device.</strong> Local data and any exports you saved stay with
          you until you delete them.
        </li>
        <li>
          <strong>WhatsApp&rsquo;s own copy.</strong> The chat history in your WhatsApp app belongs to
          your device and Meta&rsquo;s service; delete the conversation in WhatsApp to remove it.
        </li>
      </ul>

      <h2 id="more">5. More detail</h2>
      <p>
        See the <a href="/privacy">Privacy Policy</a> for what we collect and how long we keep it, or
        email <a href="mailto:mbahlesky4@gmail.com">mbahlesky4@gmail.com</a> with any question about
        deletion.
      </p>
    </LegalPage>
  );
}
