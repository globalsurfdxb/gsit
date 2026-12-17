// Submit button label while a form is sending: the words, then three dots that pulse in turn.
// Any dots already at the end of the text are replaced. The animation lives in globals.css.
export default function SendingText({ text = "Sending" }: { text?: string }) {
  return (
    <span className="sending-text" role="status" aria-live="polite">
      <span>{text.replace(/[.…\s]+$/, "")}</span>

      <span className="sending-dots" aria-hidden="true">
        <span >.</span>
        <span >.</span>
        <span >.</span>
      </span>
    </span>
  );
}
