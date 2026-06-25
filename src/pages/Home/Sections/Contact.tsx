import ButtonLink from "@/components/ButtonLink";
import { email } from "@/data";

function Contact() {
  return (
    <div className="text-center">
      <h2 className="text-brand">
        <span className="mr-1">04. </span>
        What’s Next?
      </h2>

      <h2 className="text-heading text-[clamp(40px,5vw,60px)] font-medium">
        Get In Touch
      </h2>
      <p className="mt-2.5 text-[17px]">
        Have a sweet project in mind or just want to say hi? Feel free to send
        me a message!
      </p>

      <ButtonLink
        title="Say Hello"
        href={`mailto:${email}`}
        className={{ root: "mt-10 h-13.75 w-34", link: "bg-bg text-base" }}
      />
    </div>
  );
}
export default Contact;
