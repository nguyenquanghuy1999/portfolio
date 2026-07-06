import ButtonLink from "@/components/ButtonLink";
import { email } from "@/data";
import Section from "./Section";

function Contact() {
  return (
    <Section id="contact" className="max-w-150">
      <div className="flex flex-col items-center">
        <h2 className="text-green">
          <span className="mr-1">04. </span>
          What’s Next?
        </h2>

        <h2 className="text-lightest-slate text-[clamp(40px,5vw,60px)] font-medium">
          Get In Touch
        </h2>
        <p className="mt-2.5 mb-10 text-center text-[17px]">
          Have a sweet project in mind or just want to say hi? Feel free to send
          me a message!
        </p>

        <ButtonLink
          title="Say Hello"
          href={`mailto:${email}`}
          className="h-13.75 min-w-34 text-base"
        />
      </div>
    </Section>
  );
}
export default Contact;
