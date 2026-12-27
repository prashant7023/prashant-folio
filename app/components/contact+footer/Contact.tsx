"use client";
import emailjs from "@emailjs/browser";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { toast, ToastContainer, type ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Section from "../ui/Section";

type FormValues = {
  userName: string;
  userEmail: string;
  userMessage: string;
};

const toastOptions: ToastOptions = {
  position: "bottom-left",
  autoClose: 4000,
  theme: "dark",
  className: "custom-toast",
};

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  async function onSubmit() {
    if (!formRef.current) return;
    try {
      await emailjs.sendForm(
        `${process.env.NEXT_PUBLIC_SERVICE_ID}`,
        `${process.env.NEXT_PUBLIC_TEMPLATE_ID}`,
        formRef.current,
        { publicKey: `${process.env.NEXT_PUBLIC_PUBLIC_KEY}` }
      );
      toast.success("Message sent. I'll get back to you soon.", toastOptions);
      reset();
    } catch (error) {
      console.error("EmailJS could not send the message:", error);
      toast.error(
        "Message not sent. Please try again, or message me on LinkedIn.",
        toastOptions
      );
    }
  }

  const fieldProps = (name: keyof FormValues) => ({
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: "field",
  });

  const fieldError = (name: keyof FormValues) =>
    errors[name] && (
      <p id={`${name}-error`} role="alert" className="text-red-300">
        {errors[name]?.message}
      </p>
    );

  return (
    <>
      <Section id="contact" className="shell pt-28 md:pt-40">
        <div className="glass-panel grid gap-10 rounded-card p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
          <div>
            <h2 className="section-title">Got a project in mind?</h2>
            <p className="mt-5 max-w-[38ch] text-xl leading-relaxed text-muted">
              Tell me a little about it and how I can reach you.
            </p>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="userName" className="font-semibold">
                Name
              </label>
              <input
                type="text"
                autoComplete="name"
                {...register("userName", {
                  validate: (value) =>
                    value.trim().length > 1 || "Please enter your name.",
                })}
                {...fieldProps("userName")}
              />
              {fieldError("userName")}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="userEmail" className="font-semibold">
                Email
              </label>
              <input
                type="email"
                autoComplete="email"
                spellCheck={false}
                {...register("userEmail", {
                  required: "Please enter your email address.",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "That email doesn't look right. Try name@site.com.",
                  },
                })}
                {...fieldProps("userEmail")}
              />
              {fieldError("userEmail")}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="userMessage" className="font-semibold">
                Message
              </label>
              <textarea
                rows={5}
                {...register("userMessage", {
                  validate: (value) =>
                    value.trim().length > 0 || "Please write a short message.",
                })}
                {...fieldProps("userMessage")}
              />
              {fieldError("userMessage")}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              data-blobity-radius="28"
              className="btn mt-2 sm:self-start"
            >
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>
      </Section>
      <ToastContainer />
    </>
  );
}
