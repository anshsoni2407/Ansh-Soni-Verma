export default function Section({ id, forwardRef, children }) {
  return (
    <section id={id} ref={forwardRef} className="max-w-3xl mx-auto px-4 sm:px-8 py-14 scroll-mt-24">
      {children}
    </section>
  );
}
