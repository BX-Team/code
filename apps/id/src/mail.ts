import { WorkerMailer } from 'worker-mailer';

interface Mail {
  subject: string;
  text: string;
  html: string;
}

export type CodePurpose = 'sign-in' | 'email-verification' | 'change-email' | 'forget-password';

async function send(env: Env, to: string, mail: Mail) {
  if (new URL(env.BASE_URL).hostname === 'localhost') console.log(`Mail to ${to}: ${mail.subject}\n${mail.text}`);
  // `.test` is reserved (RFC 2606) and never receives mail.
  if (to.endsWith('.test')) return;
  await WorkerMailer.send(
    {
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT),
      secure: true,
      credentials: { username: env.SMTP_USERNAME, password: env.SMTP_PASSWORD },
      authType: 'plain',
      name: new URL(env.BASE_URL).hostname,
    },
    { from: { name: 'BX ID', email: env.MAIL_FROM }, to: { email: to }, ...mail },
  );
}

const securityPage = (env: Env) => `${env.SITE_URL}/account/security`;

const link = (url: string) => `<a href="${url}">${url}</a>`;

export function sendCode(env: Env, to: string, code: string, purpose: CodePurpose) {
  const page = securityPage(env);
  const [lead, unasked, unaskedHtml] =
    purpose === 'email-verification'
      ? [
          'Your code to change the email of your BX ID is',
          `If you did not ask for it, do not share it with anyone and check your devices: ${page}`,
          `If you did not ask for it, do not share it with anyone and check your devices: ${link(page)}`,
        ]
      : [
          purpose === 'change-email'
            ? 'Your code to make this the email of your BX ID is'
            : 'Your BX ID sign-in code is',
          'If you did not ask for it, ignore this email.',
          'If you did not ask for it, ignore this email.',
        ];
  return send(env, to, {
    subject: `${code} is your BX ID code`,
    text: `${lead} ${code}.\n\nIt expires in 5 minutes. ${unasked}`,
    html: `<p>${lead}</p><p style="font-size:28px;font-weight:600;letter-spacing:4px">${code}</p><p>It expires in 5 minutes. ${unaskedHtml}</p>`,
  });
}

/** Goes to the address a BX ID has just left, which can no longer open it. */
export function sendEmailChanged(env: Env, to: string) {
  const body = 'The email of your BX ID was changed, so codes no longer come to this address.';
  const advice = 'If it was not you, write to';
  return send(env, to, {
    subject: 'The email of your BX ID was changed',
    text: `${body}\n\n${advice} support@bxteam.org.`,
    html: `<p>${body}</p><p>${advice} <a href="mailto:support@bxteam.org">support@bxteam.org</a>.</p>`,
  });
}
