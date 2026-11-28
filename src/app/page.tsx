const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="text-foreground/60 text-xs tracking-[0.3em] uppercase">Artelier</p>
      <h1 className="font-display text-5xl font-medium tracking-tight sm:text-7xl">Sutradhara</h1>
      <p className="text-foreground/70 max-w-md text-lg">
        A studio for craft, story and design. Our website is on its way.
      </p>
      {contactEmail && (
        <a
          href={`mailto:${contactEmail}`}
          className="border-foreground/30 hover:border-foreground mt-4 border-b pb-0.5 text-sm transition-colors"
        >
          {contactEmail}
        </a>
      )}
    </main>
  );
}
