
import { Mail, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <main className="page-container content-page">
      <span className="eyebrow">GET IN TOUCH</span>

      <h1>
        Have an idea?
        <br />
        Let's talk.
      </h1>

      <p>
        I'm open to interesting projects, collaborations,
        learning opportunities and conversations about technology.
      </p>

      <div className="contact-links">
        <a
          href="https://github.com/Maymoiz"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <ArrowUpRight />
        </a>

        <a
          href="https://www.linkedin.com/in/moishandlovu/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn <ArrowUpRight />
        </a>

       <a 
  href="https://mail.google.com/mail/?view=cm&fs=1&to=moishamayndlovu@gmail.com&su=Hello%20from%20Portfolio"
  target="_blank"
  rel="noopener noreferrer"
>
  <Mail /> Email <ArrowUpRight />
</a>
      </div>
    </main>
  );
}
