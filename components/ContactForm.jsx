"use client";
import { useState } from "react";

const email = "appvorasolutions@gmail.com";
export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  function update(event) { setValues({ ...values, [event.target.name]: event.target.value }); setErrors({ ...errors, [event.target.name]: "" }); setState("idle"); }
  function submit(event) {
    event.preventDefault();
    const next = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (values.subject.trim().length < 3) next.subject = "Please enter a subject.";
    if (values.message.trim().length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) { setState("error"); return; }
    const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
    const href = `mailto:${email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setState("ready");
  }
  return <form onSubmit={submit} noValidate className="surface rounded-3xl p-6 sm:p-9">
    <h2 className="text-2xl font-black">Send us a message</h2><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">Fill out the form to open a draft in your email app. Please send the draft there to reach us.</p>
    <div className="mt-7 grid gap-5 sm:grid-cols-2">{[["name","Your name","text","Jane Doe"],["email","Email address","email","jane@example.com"]].map(([name,label,type,placeholder]) => <Field key={name} {...{ name,label,type,placeholder,values,errors,update }} />)}</div>
    <div className="mt-5"><Field name="subject" label="Subject" type="text" placeholder="What would you like to discuss?" {...{ values,errors,update }} /></div>
    <div className="mt-5"><label htmlFor="message" className="block text-sm font-bold">Message</label><textarea id="message" name="message" rows="6" value={values.message} onChange={update} placeholder="Tell us about your project or question..." aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-white/15 dark:bg-white/5 dark:placeholder:text-slate-500" /><Error id="message-error" text={errors.message} /></div>
    {state === "error" && <p role="alert" className="mt-4 text-sm text-rose-600 dark:text-rose-300">Please fix the highlighted fields.</p>}{state === "ready" && <p role="status" className="mt-4 text-sm text-cyan-700 dark:text-cyan-300">Your email draft is ready. Send it from your email app to complete your message. If no app opened, email us directly at {email}.</p>}
    <button type="submit" className="button-primary mt-6 w-full sm:w-auto">Open email draft →</button>
  </form>;
}
function Error({ id, text }) { return text ? <p id={id} className="mt-1 text-xs text-rose-600 dark:text-rose-300">{text}</p> : null; }
function Field({ name,label,type,placeholder,values,errors,update }) { return <div><label htmlFor={name} className="block text-sm font-bold">{label}</label><input id={name} name={name} type={type} value={values[name]} onChange={update} placeholder={placeholder} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-white/15 dark:bg-white/5 dark:placeholder:text-slate-500" /><Error id={`${name}-error`} text={errors[name]} /></div>; }
