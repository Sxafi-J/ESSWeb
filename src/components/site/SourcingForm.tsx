import { useServerFn } from "@tanstack/react-start";
import { Check, CheckCircle2, Copy, Mail, MessageCircle, Paperclip, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

import { CtaButton } from "./CtaButton";
import {
  ALLOWED_EXTENSIONS,
  MAX_FILES,
  MAX_TOTAL_BYTES,
  submitSourcingRequest,
} from "@/lib/sourcing.functions";
import { cn } from "@/lib/utils";

export const formCategories = [
  "Footwear",
  "Sports & Fitness",
  "Apparel & Workwear",
  "Home Textiles",
  "Bags & Carry Solutions",
  "Camping & Outdoor",
  "Grooming Products",
  "Household Products",
  "Plastic Products",
  "Food Ingredients & Condiments",
  "Other",
];

const inputCls =
  "block min-w-0 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30 sm:px-4 sm:py-3";

const ESS_EMAIL = "easysourcingsolution@gmail.com";
const ESS_WHATSAPP = "971503947208";

type Errors = { [k: string]: string | undefined };

function Field({ label, name, required, error, hint, children, full }: {
  label: string; name: string; required?: boolean | undefined; error?: string | undefined; hint?: string | undefined; children: ReactNode; full?: boolean | undefined;
}) {
  return (
    <div className={cn("min-w-0", full && "sm:col-span-2")}>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-foreground">
        {label} {required ? <span className="text-destructive" aria-hidden>*</span> : null}
        {hint ? <span className="ml-1 font-normal text-muted-foreground">{hint}</span> : null}
      </label>
      {children}
      {error ? <p id={`${name}-error`} className="mt-1.5 text-sm text-destructive">{error}</p> : null}
    </div>
  );
}

function Group({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 border-t border-border pt-5 first:border-t-0 first:pt-0 sm:pt-8">
      <legend className="mb-3 flex items-baseline gap-2 sm:mb-6 sm:gap-3">
        <span className="font-display text-base text-accent sm:text-lg">{n}</span>
        <span className="font-display text-xl text-primary sm:text-2xl">{title}</span>
      </legend>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">{children}</div>
    </fieldset>
  );
}

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = reject;
    r.readAsDataURL(file);
  });

const mb = (b: number) => `${(b / 1024 / 1024).toFixed(1)} MB`;

export function SourcingForm({ initialCategory }: { initialCategory?: string | undefined }) {
  const submit = useServerFn(submitSourcingRequest);
  const startedAt = useRef(Date.now());
  const [category, setCategory] = useState(initialCategory ?? "");
  const [customization, setCustomization] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [emailFallback, setEmailFallback] = useState("");
  const [whatsappFallback, setWhatsappFallback] = useState("");
  const [copyText, setCopyText] = useState("");
  const [copied, setCopied] = useState(false);

  const copyDetails = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
    } catch {
      const el = document.createElement("textarea");
      el.value = copyText;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files];
    const errs: string[] = [];
    for (const f of Array.from(list)) {
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      if (!ALLOWED_EXTENSIONS.includes(ext)) { errs.push(`${f.name}: file type not supported`); continue; }
      if (next.length >= MAX_FILES) { errs.push(`Maximum ${MAX_FILES} files`); break; }
      next.push(f);
    }
    const total = next.reduce((s, f) => s + f.size, 0);
    if (total > MAX_TOTAL_BYTES) errs.push(`Total size ${mb(total)} exceeds the ${mb(MAX_TOTAL_BYTES)} limit`);
    setFiles(total > MAX_TOTAL_BYTES ? files : next);
    setErrors((e) => ({ ...e, files: errs.join(". ") }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const errs: Errors = {};
    const req = { fullName: "Full name", company: "Company name", email: "Business email", phone: "Phone / WhatsApp number", country: "Country", requirement: "Product requirement", quantity: "Estimated quantity", destination: "Destination country" } as const;
    for (const [k, label] of Object.entries(req)) if (!v(k)) errs[k] = `${label} is required`;
    if (!category) errs["category"] = "Please select a product category";
    if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) errs["email"] = "Please enter a valid email address";
    if (v("phone") && !/^\+?[0-9\s\-()]{7,20}$/.test(v("phone"))) errs["phone"] = "Please enter a valid phone number, including country code";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0] ?? "")?.focus();
      return;
    }
    // Even if the email API is not configured, offer a user-controlled email fallback.
    // Attachments must be added manually in the email application.
    const summary = [
      `Full Name: ${v("fullName")}`,
      `Company: ${v("company")}`,
      `Business Email: ${v("email")}`,
      `Phone / WhatsApp: ${v("phone")}`,
      `Country: ${v("country")}`,
      `Contact Method: ${v("contactMethod")}`,
      `Category: ${category}`,
      `Requirement: ${v("requirement").slice(0, 500)}`,
      `Estimated Quantity: ${v("quantity")}`,
      `Customization: ${customization}`,
      `Destination: ${v("destination")}`,
      `Target Price: ${v("targetPrice")}`,
      `Timeline: ${v("timeline")}`,
      `Additional Requirements: ${v("additional").slice(0, 300)}`,
      `Reference files to attach manually: ${files.map((f) => f.name).join(", ") || "None"}`,
    ];
    const details = summary.join("\n");
    setEmailFallback(
      `mailto:${ESS_EMAIL}?subject=${encodeURIComponent("Sourcing Request – " + category)}&body=${encodeURIComponent(details)}`,
    );
    setWhatsappFallback(
      `https://wa.me/${ESS_WHATSAPP}?text=${encodeURIComponent(`Sourcing request – ${category}\n\n${details}`.slice(0, 1500))}`,
    );
    setCopyText(details);
    setCopied(false);
    setStatus("sending");
    setServerError("");
    try {
      const encoded = await Promise.all(files.map(async (f) => ({ name: f.name, type: f.type, size: f.size, base64: await toBase64(f) })));
      const res = await submit({
        data: {
          fullName: v("fullName"), company: v("company"), email: v("email"), phone: v("phone"), country: v("country"),
          contactMethod: v("contactMethod"), category, requirement: v("requirement"), quantity: v("quantity"),
          customization, branding: v("branding"), productCustomization: v("productCustomization"), packaging: v("packaging"),
          destination: v("destination"), targetPrice: v("targetPrice"), timeline: v("timeline"), additional: v("additional"),
          website: v("website"), elapsedMs: Date.now() - startedAt.current, files: encoded,
        },
      });
      if (res.ok) { setStatus("done"); document.getElementById("sourcing-request")?.scrollIntoView({ behavior: "smooth" }); return; }
      setServerError(res.error === "not_configured" || res.error === "send_failed"
        ? "We couldn't send your request automatically just now. Your details are ready — send them to ESS with one tap below."
        : res.error);
      setStatus("error");
    } catch {
      setServerError("Something went wrong while sending. Please try again, or send your request directly using the options below.");
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="rounded-sm border border-border bg-card p-10 text-center shadow-soft sm:p-14" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
        <p className="mx-auto mt-6 max-w-lg font-display text-2xl leading-snug text-primary sm:text-3xl">
          Thank you. Your sourcing request has been submitted to Easy Sourcing Solution.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <CtaButton href="/products">Return to Products</CtaButton>
          <CtaButton href="/contact" variant="outline">Contact ESS</CtaButton>
        </div>
      </div>
    );
  }

  const aria = (k: string) => ({ id: k, name: k, "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} className="min-w-0 space-y-6 rounded-sm border border-border bg-card p-4 shadow-soft sm:space-y-10 sm:p-10">
      <div className="hidden" aria-hidden>
        <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <Group n="01" title="Contact Information">
        <Field label="Full Name" name="fullName" required error={errors["fullName"]}><input {...aria("fullName")} autoComplete="name" className={inputCls} /></Field>
        <Field label="Company Name" name="company" required error={errors["company"]}><input {...aria("company")} autoComplete="organization" className={inputCls} /></Field>
        <Field label="Business Email" name="email" required error={errors["email"]}><input {...aria("email")} type="email" autoComplete="email" className={inputCls} /></Field>
        <Field label="Phone / WhatsApp Number" name="phone" required error={errors["phone"]}><input {...aria("phone")} type="tel" autoComplete="tel" placeholder="+1 555 123 4567" className={inputCls} /></Field>
        <Field label="Country" name="country" required error={errors["country"]}><input {...aria("country")} autoComplete="country-name" className={inputCls} /></Field>
        <Field label="Preferred Contact Method" name="contactMethod">
          <select {...aria("contactMethod")} defaultValue="" className={inputCls}>
            <option value="">No preference</option>
            <option>Email</option>
            <option>Phone / WhatsApp</option>
          </select>
        </Field>
      </Group>

      <Group n="02" title="Product Requirement">
        <Field label="Product Category" name="category" required error={errors["category"]}>
          <select {...aria("category")} value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
            <option value="" disabled>Select a category</option>
            {formCategories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Estimated Quantity" name="quantity" required error={errors["quantity"]}>
          <input {...aria("quantity")} placeholder="e.g. 5,000 pieces, 1 container, to be discussed" className={inputCls} />
        </Field>
        <Field label="Product / Requirement" name="requirement" required error={errors["requirement"]} full>
          <textarea {...aria("requirement")} rows={5} placeholder="Tell us what product you are looking for, including any specifications or reference information." className={inputCls} />
        </Field>
      </Group>

      <Group n="03" title="Customization">
        <div className="sm:col-span-2">
          <p className="mb-3 text-sm font-medium text-foreground">Do you require customization or private labeling?</p>
          <div className="flex flex-wrap gap-3" role="radiogroup">
            {["Yes", "No", "Not Sure"].map((o) => (
              <label key={o} className={cn("cursor-pointer rounded-sm border px-5 py-3 text-sm font-medium transition-colors", customization === o ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background text-foreground hover:border-primary")}>
                <input type="radio" name="customization" value={o} checked={customization === o} onChange={() => setCustomization(o)} className="sr-only" />
                {o}
              </label>
            ))}
          </div>
        </div>
        {customization === "Yes" ? (
          <>
            <Field label="Branding / Logo Requirements" name="branding" hint="(optional)" full><textarea {...aria("branding")} rows={3} className={inputCls} /></Field>
            <Field label="Product Customization Requirements" name="productCustomization" hint="(optional)" full><textarea {...aria("productCustomization")} rows={3} className={inputCls} /></Field>
            <Field label="Packaging Requirements" name="packaging" hint="(optional)" full><textarea {...aria("packaging")} rows={3} className={inputCls} /></Field>
          </>
        ) : null}
      </Group>

      <Group n="04" title="Commercial & Delivery">
        <Field label="Destination Country" name="destination" required error={errors["destination"]}><input {...aria("destination")} className={inputCls} /></Field>
        <Field label="Target Price" name="targetPrice" hint="(optional)"><input {...aria("targetPrice")} placeholder="e.g. USD 4.50 per unit" className={inputCls} /></Field>
        <Field label="Desired Delivery Timeline" name="timeline" hint="(optional)" full>
          <input {...aria("timeline")} list="timeline-options" placeholder="e.g. 1–2 months, flexible, or a specific date" className={inputCls} />
          <datalist id="timeline-options">
            <option value="As soon as possible" /><option value="1–2 months" /><option value="3–6 months" /><option value="Specific date: " /><option value="Flexible" />
          </datalist>
        </Field>
      </Group>

      <Group n="05" title="Upload Reference Files">
        <div className="sm:col-span-2">
          <p className="mb-4 text-sm text-muted-foreground">
            Product images, reference photos, specifications, technical drawings, packaging references or branding files.
          </p>
          <label htmlFor="files" className="flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-primary/30 bg-background px-6 py-8 text-center transition-colors hover:border-primary">
            <Paperclip className="h-6 w-6 text-accent" />
            <span className="mt-3 text-sm font-semibold text-primary">Choose files</span>
            <span className="mt-1 text-xs text-muted-foreground">
              Up to {MAX_FILES} files, {mb(MAX_TOTAL_BYTES).replace(".0", "")} total. Images, PDF, Word, Excel, PowerPoint, AI/EPS/SVG, TXT/CSV or ZIP.
            </span>
            <input id="files" type="file" multiple className="sr-only" accept={ALLOWED_EXTENSIONS.map((e) => `.${e}`).join(",")} onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
          </label>
          {errors["files"] ? <p className="mt-2 text-sm text-destructive">{errors["files"]}</p> : null}
          {files.length ? (
            <ul className="mt-4 space-y-2">
              {files.map((f, i) => (
                <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 rounded-sm bg-secondary/60 px-4 py-2 text-sm">
                  <span className="truncate">{f.name} <span className="text-muted-foreground">· {mb(f.size)}</span></span>
                  <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-destructive"><X className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Group>

      <Group n="06" title="Additional Information">
        <Field label="Additional Requirements" name="additional" hint="(optional)" full>
          <textarea {...aria("additional")} rows={4} placeholder="Add any other information that may help us understand your sourcing requirement." className={inputCls} />
        </Field>
      </Group>

      <div className="border-t border-border pt-8">
        {serverError ? (
          <div role="alert" className="mb-6 rounded-sm border border-destructive/30 bg-destructive/5 px-4 py-4 text-sm sm:px-5">
            <p className="break-words font-medium text-destructive">{serverError}</p>
            {emailFallback ? (
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <a
                  href={emailFallback}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
                >
                  <Mail className="h-4 w-4" /> Open email app
                </a>
                <a
                  href={whatsappFallback}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-primary/30 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <MessageCircle className="h-4 w-4" /> Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={copyDetails}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied" : "Copy details"}
                </button>
              </div>
            ) : null}
            <p className="mt-3 text-xs text-muted-foreground">
              The email option opens your email app with the request already filled in.
              {files.length > 0 ? " Please attach your reference files to that email yourself." : ""}
            </p>
          </div>
        ) : null}
        <button type="submit" disabled={status === "sending"} className="inline-flex w-full items-center justify-center rounded-sm bg-primary px-8 py-4 text-[0.95rem] font-semibold tracking-wide text-primary-foreground shadow-soft transition-all hover:bg-primary-deep hover:shadow-lift disabled:opacity-60 sm:w-auto">
          {status === "sending" ? "Submitting…" : "Submit Sourcing Request"}
        </button>
        <p className="mt-4 text-sm text-muted-foreground">Your enquiry will be reviewed by the Easy Sourcing Solution team.</p>
      </div>
    </form>
  );
}
