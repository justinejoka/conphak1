'use client';

import Image from 'next/image';
import Link from 'next/link';

interface Report {
  year: string;
  file: string;
}

export default function AnnualReports() {
  const reports: Report[] = [
    { year: '2023', file: '/reports/annual-report-2023.pdf' },
    { year: '2022', file: '/reports/annual-report-2022.pdf' },
    { year: '2021', file: '/reports/annual-report-2021.pdf' },
  ];

  return (
    <section className="bg-gray-50 py-20 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-700 mb-6 text-center">Annual Reports</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {reports.map(({ year, file }, idx) => (
          <a
            key={idx}
            href={file}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-6 border border-gray-300 rounded-lg shadow hover:shadow-md transition"
          >
            <h3 className="text-xl font-bold text-red-700 mb-2">Annual Report {year}</h3>
            <p>Click to view or download our detailed report for {year}.</p>
          </a>
        ))}
      </div>
    </section>
  );
}
