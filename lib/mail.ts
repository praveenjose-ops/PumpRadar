import { Resend } from "resend";

const TO = process.env.MAIL_TO ?? "pjose@idexcorp.com";
const SITE = "https://pumpradar-idex.vercel.app";

export const TEST_MAIL_TEXT = "The inputs to PumpRadar (IDEX) has been completed";

function config() {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!apiKey || !from) return null;
  return { apiKey, from };
}

export async function sendMail(subject: string, text: string) {
  const ready = config();
  if (!ready) return { sent: false as const, reason: "RESEND_API_KEY and MAIL_FROM are required" };
  const resend = new Resend(ready.apiKey);
  const result = await resend.emails.send({ from: ready.from, to: TO, subject, text });
  if (result.error) return { sent: false as const, reason: result.error.message };
  return { sent: true as const, id: result.data?.id ?? "" };
}

export function sendTestMail() {
  return sendMail("PumpRadar", TEST_MAIL_TEXT);
}

export function sendMondayMail(actions: string[]) {
  const lines = ["The Monday brief is ready.", `${SITE}/briefs`, ...actions.slice(0, 5)];
  return sendMail("PumpRadar Monday brief", lines.join("\n"));
}
