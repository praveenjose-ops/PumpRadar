import { sendTestMail } from "../lib/mail";

const result = await sendTestMail();
console.log(result.sent ? "sent" : result.reason);
process.exit(result.sent ? 0 : 1);
