import { SmartLink as Link } from "@/components/SmartLink";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-32 sm:px-8">
      <h1 className="font-serif text-5xl">Page not found</h1>
      <p className="mt-4 text-mute"><Link href="/" className="underline">Return to the homepage</Link></p>
    </div>
  );
}
