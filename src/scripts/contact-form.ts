/**
 * Contact form: prefill from the URL (?topic=quote&product=FCLS) and send
 * through the form service from src/config/site.ts, or via mailto while no
 * service key is configured.
 */
const form = document.querySelector<HTMLFormElement>("[data-contact-form]");

if (form) {
  const topic = form.querySelector<HTMLSelectElement>("[data-topic]")!;
  const message = form.querySelector<HTMLTextAreaElement>("[data-message]")!;
  const subject = form.querySelector<HTMLInputElement>("[data-subject]")!;
  const submit = form.querySelector<HTMLButtonElement>("[data-submit]")!;
  const status = form.querySelector<HTMLElement>("[data-status]")!;
  const texts = JSON.parse(form.dataset.messages ?? "{}") as Record<string, string>;
  const { endpoint = "", accessKey = "", fallbackEmail = "" } = form.dataset;

  const params = new URLSearchParams(window.location.search);
  const requestedTopic = params.get("topic");
  const product = params.get("product")?.slice(0, 80) ?? "";
  if (requestedTopic && [...topic.options].some((o) => o.value === requestedTopic)) topic.value = requestedTopic;
  if (product && !message.value) message.value = `${product}: `;

  const buildSubject = () => {
    const label = topic.selectedOptions[0]?.textContent?.trim() ?? "";
    return ["MAXWELL MANAGEMENT", label, product].filter(Boolean).join(" — ");
  };

  const setStatus = (text: string, kind: "info" | "success" | "error" = "info") => {
    status.textContent = text;
    status.style.color =
      kind === "error" ? "#b4412f" : kind === "success" ? "var(--color-sage)" : "var(--color-text-muted)";
  };

  const sendByMail = () => {
    const data = new FormData(form);
    const body = [
      `${data.get("message") ?? ""}`,
      "",
      "—",
      `${data.get("name") ?? ""}`,
      `${data.get("company") ?? ""}`,
      `${data.get("email") ?? ""}`,
      `${data.get("phone") ?? ""}`,
    ]
      .filter((line, i) => i < 3 || line)
      .join("\n");
    setStatus(texts.mailtoNote);
    window.location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent(buildSubject())}&body=${encodeURIComponent(body)}`;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    subject.value = buildSubject();

    if (!accessKey) {
      sendByMail();
      return;
    }

    submit.disabled = true;
    setStatus(texts.sending);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus(texts.success, "success");
    } catch {
      status.textContent = "";
      setStatus(`${texts.error} `, "error");
      const link = document.createElement("a");
      link.href = `mailto:${fallbackEmail}`;
      link.textContent = fallbackEmail;
      link.className = "underline";
      status.append(link);
    } finally {
      submit.disabled = false;
    }
  });
}
