import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Request to Join a WhatsApp Group",
  description: "Ask to join the Next Gen parent or Link & Dink adult WhatsApp group.",
};

const mailLink = (email: string, subject: string, body: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const groups = [
  {
    id: "parents",
    heading: "Next Gen parents and guardians",
    description:
      "Email us from the parent or guardian address used for registration. We’ll match it to your registration before sharing an invite. Please don’t include your child’s name, birth date, or phone number.",
    email: site.email,
    subject: "Request to join: Next Gen parents WhatsApp",
    body: "Hi Coach Sam, I’d like to join the Next Gen parents WhatsApp group. I’m sending this from the email I used to register. My name is ",
  },
  {
    id: "adults",
    heading: "Link & Dink · Montgomery County adult players",
    description:
      "Tell us your name and where you usually play. We’ll review the request and reply privately.",
    email: "admin@linkanddink.com",
    subject: "Request to join: Link & Dink MoCo WhatsApp",
    body: "Hi Link & Dink, I’d like to join the MoCo WhatsApp group. My name is [your name] and I usually play near [your area].",
  },
] as const;

export default function WhatsAppRequestsPage() {
  return (
    <main className="min-h-screen bg-ngpa-navy px-5 py-16 text-ngpa-white sm:px-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-heading text-4xl font-black">Request to join a WhatsApp group</h1>
        <p className="mt-4 text-ngpa-white/75">
          A group admin reviews requests. The buttons open a draft in your email app.
          Nothing is sent until you send it.
        </p>
        {groups.map(({ id, heading, description, email, subject, body }) => (
          <section key={id} id={id} className="mt-8 scroll-mt-24 rounded-2xl border border-ngpa-slate bg-ngpa-panel p-6">
            <h2 className="font-heading text-xl font-bold">{heading}</h2>
            <p className="mt-3 text-ngpa-white/75">{description}</p>
            <a className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-ngpa-teal px-5 font-bold text-ngpa-deep" href={mailLink(email, subject, body)}>
              Email a request for {id === "parents" ? "Next Gen" : "Link & Dink"}
            </a>
            <p className="mt-3 break-all text-sm text-ngpa-white/75">Or email {email}.</p>
          </section>
        ))}
      </div>
    </main>
  );
}
