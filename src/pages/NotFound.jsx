import { Link } from "react-router-dom";
import { Page } from "../components/ui";

export default function NotFound() {
  return (
    <Page>
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-5 px-4 py-24 text-center">
        <span className="font-display text-[100px] leading-none text-latte">404</span>
        <h1 className="font-display text-3xl text-ink">
          This page is hiding <span className="italic text-coffee">behind the curtains</span>
        </h1>
        <p className="max-w-sm text-sm leading-relaxed text-ink/60">
          The page you’re looking for slipped away — let’s take you back to
          something beautiful.
        </p>
        <Link
          to="/"
          className="mt-3 inline-flex h-12 items-center rounded-full bg-ink px-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-coffee"
        >
          Back to Maree
        </Link>
      </div>
    </Page>
  );
}
