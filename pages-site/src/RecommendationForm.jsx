import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { useLang } from "@/components/portfolio/LanguageProvider";
import { submitRecommendation } from "./recommendation-inbox";

const FIELD =
  "w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-[14.5px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-1 focus:ring-primary/30";

export default function RecommendationForm() {
  const { c, lang } = useLang();
  const f = c.recommendations.form;
  const ar = lang === "ar";
  const empty = {
    name: "",
    email: "",
    phone: "",
    job_title: "",
    company: "",
    relation: "",
    profile_url: "",
    project_context: "",
    message: "",
    consent: false,
    website: "",
  };
  const [values, setValues] = useState(empty);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const update = (key) => (e) =>
    setValues((v) => ({
      ...v,
      [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await submitRecommendation(values);
      setValues(empty);
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  const fields = [
    ["name", f.name, "text", 80, true],
    ["email", ar ? "البريد الإلكتروني (خاص)" : "Email (private)", "email", 254, true],
    ["phone", ar ? "الهاتف (خاص، اختياري)" : "Phone (private, optional)", "tel", 40],
    ["job_title", f.jobTitle, "text", 80],
    ["company", f.company, "text", 80],
    ["relation", f.relation, "text", 80],
    ["profile_url", ar ? "رابط مهني (خاص، اختياري)" : "Professional profile (private, optional)", "url", 500],
    ["project_context", ar ? "المشروع أو سياق العمل (خاص)" : "Project / work context (private)", "text", 500],
  ];

  return (
    <form
      onSubmit={submit}
      className="rounded-sm border border-border bg-card p-6 shadow-[0_18px_44px_-28px_hsl(var(--foreground)/0.2)] md:p-8"
    >
      <div className="flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        <h3 className="font-display text-lg font-semibold">{f.title}</h3>
      </div>
      <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground">
        {ar
          ? "أرسل توصيتك إلى فرّاز للمراجعة. لن تظهر على الموقع قبل موافقته. سيبقى بريدك وهاتفك وتفاصيل التواصل خاصة."
          : "Send your recommendation to Faraz for review. It will appear on the portfolio only after his approval. Your email, phone, profile link and work context stay private."}
      </p>

      {status === "success" ? (
        <div role="status" className="my-6 rounded-sm border border-primary/30 bg-primary/[0.06] p-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Check className="h-4 w-4" />
          </div>
          <p className="mt-3 text-[15px] font-medium">
            {ar ? "تم حفظ توصيتك للمراجعة. شكراً لك." : "Your recommendation has been saved for review. Thank you."}
          </p>
          <button
            type="button"
            className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-primary underline underline-offset-4"
            onClick={() => setStatus("idle")}
          >
            {ar ? "إرسال توصية أخرى" : "Submit another recommendation"}
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {fields.map(([key, label, type, maxLength, required]) => (
              <label key={key} className="block">
                <span className="micro block">
                  {label}
                  {required ? " *" : ""}
                </span>
                <input
                  className={`mt-1.5 ${FIELD}`}
                  type={type}
                  dir={["email", "phone", "profile_url"].includes(key) ? "ltr" : undefined}
                  required={required}
                  maxLength={maxLength}
                  value={values[key]}
                  onChange={update(key)}
                  placeholder={key === "profile_url" ? "https://…" : undefined}
                />
              </label>
            ))}
          </div>

          <label className="mt-4 block">
            <span className="micro block">{f.message} *</span>
            <textarea
              className={`mt-1.5 min-h-32 ${FIELD}`}
              required
              minLength={10}
              maxLength={700}
              value={values.message}
              onChange={update("message")}
            />
          </label>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {ar ? "لا تُضمّن بيانات التواصل في نص التوصية." : "Please keep contact details out of your recommendation text."}
          </p>

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={update("website")}
            className="hidden"
            aria-hidden="true"
          />

          <label className="mt-5 flex items-start gap-3 rounded-sm border border-border/70 bg-background/60 p-3.5 text-[13.5px] leading-relaxed">
            <input
              className="mt-1 h-4 w-4 rounded-sm accent-primary"
              type="checkbox"
              required
              checked={values.consent}
              onChange={update("consent")}
            />
            <span>
              {ar
                ? "أوافق على حفظ بياناتي للمراجعة ونشر اسمي ومنصبي وشركتي وعلاقتي المهنية ونص توصيتي بعد موافقة فرّاز. لن تُنشر بيانات التواصل الخاصة بي."
                : "I consent to storing my details for review and publishing my name, role, company, working relationship and recommendation after Faraz approves it. My private contact details will not be published."}
            </span>
          </label>

          {error ? (
            <p role="alert" className="mt-4 rounded-sm border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <button disabled={status === "sending"} className="btn-solid mt-5 w-full disabled:opacity-60 sm:w-auto">
            {status === "sending" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{f.sending}</span>
              </>
            ) : ar ? (
              "إرسال للمراجعة"
            ) : (
              "Submit for review"
            )}
          </button>
        </>
      )}
    </form>
  );
}
