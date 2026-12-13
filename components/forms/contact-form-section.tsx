import { publicContactConfiguration } from "@/lib/contact/server.mjs";
import { ContactForm } from "./contact-form";
export function ContactFormSection({
  context = "home",
  title,
  description,
  buttonClassName,
}: {
  context?: "home" | "portfolio";
  title?: string;
  description?: string;
  buttonClassName?: string;
}) {
  return (
    <ContactForm
      context={context}
      config={publicContactConfiguration()}
      title={title}
      description={description}
      buttonClassName={buttonClassName}
    />
  );
}
