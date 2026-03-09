'use client';

interface Testimonial {
  name: string;
  story: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: 'Faith, Kisumu',
      story:
        'Thanks to the outreach team, I was tested early and received the support I needed to start treatment.',
    },
    {
      name: 'Ali, Kwale',
      story:
        'The TB awareness campaign helped me recognize the symptoms and seek care before it was too late.',
    },
  ];

  return (
    <section className="py-12 px-6 sm:px-8 max-w-6xl mx-auto">
      <h2 className="text-lg font-semibold text-gray-800 text-center mb-8">
        Real Stories. Real Impact.
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map(({ name, story }, idx) => (
          <blockquote
            key={idx}
            className="relative bg-gray-50 border border-gray-200 rounded-md p-5"
          >
            <span className="absolute left-0 top-0 h-full w-1 bg-red-600 rounded-l-md" />

            <p className="text-sm text-gray-700 leading-relaxed italic">
              “{story}”
            </p>

            <footer className="mt-3 text-sm font-medium text-gray-900 text-right">
              — {name}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
