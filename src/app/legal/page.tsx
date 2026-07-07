import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { formatDate } from "@/utils/format";
import { getLegalDocuments } from "@/services/legal.service";
import { T } from "@/components/common/T";
import { L } from "@/components/common/L";
import { pick } from "@/lib/localize";
import { DEFAULT_LOCALE } from "@/constants/i18n";

export const metadata: Metadata = {
  title: "Legal Documents",
  description:
    "Access official documents, registrations, governance rules, and compliance reports for Aradhana Bachat.",
};

export default async function LegalPage() {
  const documents = await getLegalDocuments();

  return (
    <main>
      <PageHeader
        eyebrow={<T k="ph.legal.eyebrow" />}
        title={<T k="ph.legal.title" />}
        description={<T k="ph.legal.desc" />}
      />

      <section className="section">
        <div className="container-page">
          <h2 className="sr-only">Documents</h2>
          {documents.length === 0 ? (
            <EmptyState
              title={<T k="empty.title" />}
              icon={<FileText className="h-7 w-7" aria-hidden="true" />}
            />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {documents.map((doc) => (
                <li key={doc.id} className="card flex items-start gap-4">
                  <span className="bg-primary-50 text-primary-800 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
                    <FileText className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="badge">
                      <L value={doc.category} />
                    </span>
                    <h3 className="mt-2 text-lg">
                      <L value={doc.title} />
                    </h3>
                    {doc.updatedAt && (
                      <p className="mt-1 text-xs text-slate-500">
                        <T k="legal.updated" /> {formatDate(doc.updatedAt)}
                      </p>
                    )}
                  </div>
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline shrink-0 px-4 py-2 text-xs"
                    aria-label={pick(doc.title, DEFAULT_LOCALE)}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <T k="btn.view" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
