import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Upload,
  UploadCloud,
  X,
} from 'lucide-react';
import { useTracker } from '../context/TrackerContext';
import type { DocumentItem, DocumentStatus } from '../types/tracker';
import { DocumentStatusBadge } from '../components/StatusBadge';

type FilterTab = 'All' | 'Action Needed' | 'Under Review' | 'Verified';

export const DocumentsPage: React.FC = () => {
  const { state, uploadOrReplaceDocument, simulateVerifyDocument, pushToast } = useTracker();
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadModalDoc, setUploadModalDoc] = useState<DocumentItem | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [customerNote, setCustomerNote] = useState('');
  const [fileError, setFileError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const counts = {
    total: state.documents.length,
    actionNeeded: state.documents.filter(
      (d) => d.status === 'Required' || d.status === 'Changes Required'
    ).length,
    underReview: state.documents.filter(
      (d) => d.status === 'Under Review' || d.status === 'Uploaded'
    ).length,
    verified: state.documents.filter((d) => d.status === 'Verified').length,
  };

  const filteredDocs = state.documents.filter((doc) => {
    const matchesTab =
      activeTab === 'All'
        ? true
        : activeTab === 'Action Needed'
          ? doc.status === 'Required' || doc.status === 'Changes Required'
          : activeTab === 'Under Review'
            ? doc.status === 'Under Review' || doc.status === 'Uploaded'
            : doc.status === 'Verified';

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.category.toLowerCase().includes(q) ||
      (doc.fileName ?? '').toLowerCase().includes(q);

    return matchesTab && matchesSearch;
  });

  const openUploadModal = (doc: DocumentItem) => {
    setUploadModalDoc(doc);
    setSelectedFile(null);
    setCustomerNote('');
    setFileError('');
  };

  const validateAndSelectFile = (file: File, doc: DocumentItem) => {
    const allowedExtensions = ['pdf', 'png', 'jpg', 'jpeg'];
    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!allowedExtensions.includes(ext)) {
      setFileError('Unsupported format. Please choose a PDF, JPG, or PNG file.');
      setSelectedFile(null);
      return;
    }
    if (file.size > doc.maxSizeMB * 1024 * 1024) {
      setFileError(`File exceeds ${doc.maxSizeMB} MB limit.`);
      setSelectedFile(null);
      return;
    }
    setFileError('');
    setSelectedFile(file);
  };

  const handleConfirmUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadModalDoc) return;
    if (!selectedFile) {
      setFileError('Please select a file before uploading.');
      return;
    }
    uploadOrReplaceDocument(uploadModalDoc.id, selectedFile, customerNote);
    setUploadModalDoc(null);
    setSelectedFile(null);
    setCustomerNote('');
  };

  const handleQuickDemoSampleFile = () => {
    if (!uploadModalDoc) return;
    const sampleName =
      uploadModalDoc.id === 'doc-4'
        ? 'office_electricity_bill_jan2027.pdf'
        : uploadModalDoc.id === 'doc-5'
          ? 'signed_property_owner_noc.pdf'
          : `${uploadModalDoc.id}_updated.pdf`;
    const blob = new Blob(['Illustrative demo document placeholder'], {
      type: 'application/pdf',
    });
    const mockFile = new File([blob], sampleName, { type: 'application/pdf' });
    setSelectedFile(mockFile);
    setFileError('');
    pushToast({
      title: 'Sample file attached',
      description: `Attached ${sampleName} for quick demo testing.`,
      tone: 'info',
    });
  };

  const statusOrder: Record<DocumentStatus, number> = {
    'Changes Required': 0,
    Required: 1,
    Uploaded: 2,
    'Under Review': 3,
    Verified: 4,
  };

  const sortedDocs = [...filteredDocs].sort(
    (a, b) => statusOrder[a.status] - statusOrder[b.status]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Header & Summary KPIs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Document Centre
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Upload required incorporation files, review comments from Priya Sharma, and replace
              flagged documents. Metadata persists in LocalStorage.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
            <ShieldCheck className="h-4 w-4 text-blue-600" />
            <span>
              <strong className="text-slate-900">{counts.verified}</strong> of{' '}
              <strong className="text-slate-900">{counts.total}</strong> Verified
            </span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="text-xs text-slate-500">Total Required</span>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900">
              {counts.total}
            </p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
            <span className="text-xs font-medium text-amber-800">Action Needed</span>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-amber-900">
              {counts.actionNeeded}
            </p>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5">
            <span className="text-xs font-medium text-blue-800">Uploaded / Review</span>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-blue-900">
              {counts.underReview}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
            <span className="text-xs font-medium text-emerald-800">Verified</span>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-emerald-900">
              {counts.verified}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Search */}
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
          {(['All', 'Action Needed', 'Under Review', 'Verified'] as FilterTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === tab
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents or filenames..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </section>

      {/* Document Cards List */}
      <section className="space-y-4">
        {sortedDocs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-sm font-medium text-slate-700">
              No documents match your current filter.
            </p>
            <button
              onClick={() => {
                setActiveTab('All');
                setSearchQuery('');
              }}
              className="mt-2 text-xs font-semibold text-blue-600 hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          sortedDocs.map((doc) => {
            const needsAction =
              doc.status === 'Required' || doc.status === 'Changes Required';

            return (
              <div
                key={doc.id}
                className={`rounded-2xl border bg-white p-5 shadow-xs transition ${
                  doc.status === 'Changes Required'
                    ? 'border-amber-300 ring-1 ring-amber-400/20'
                    : doc.status === 'Required'
                      ? 'border-rose-200'
                      : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {doc.category}
                      </span>
                      <DocumentStatusBadge status={doc.status} />
                      <span className="text-[11px] text-slate-400">
                        {doc.acceptedFormats} · Max {doc.maxSizeMB} MB
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold text-slate-900">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-slate-600">{doc.description}</p>

                    {/* Uploaded File Metadata Pill */}
                    {doc.fileName && (
                      <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs">
                        <FileText className="h-3.5 w-3.5 text-blue-600" />
                        <span className="font-mono font-medium text-slate-800">
                          {doc.fileName}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500">{doc.fileSize}</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500">Uploaded {doc.uploadedAt}</span>
                      </div>
                    )}

                    {/* Professional Comment Box */}
                    {doc.professionalComment && (
                      <div
                        className={`mt-2 flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                          doc.status === 'Changes Required'
                            ? 'border-amber-200 bg-amber-50/70 text-amber-950'
                            : doc.status === 'Verified'
                              ? 'border-emerald-200 bg-emerald-50/50 text-emerald-900'
                              : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {doc.status === 'Changes Required' ? (
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                        ) : (
                          <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        )}
                        <div>
                          <span className="font-semibold">
                            {doc.reviewedBy ? `${doc.reviewedBy} (Advisor Comment): ` : 'Status Note: '}
                          </span>
                          <span>{doc.professionalComment}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-col lg:items-end">
                    <button
                      onClick={() => openUploadModal(doc)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                        needsAction
                          ? 'bg-blue-600 text-white shadow-xs hover:bg-blue-700'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {doc.fileName ? (
                        <>
                          <RefreshCw className="h-3.5 w-3.5" />
                          <span>Replace Document</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-3.5 w-3.5" />
                          <span>Upload Document</span>
                        </>
                      )}
                    </button>

                    {(doc.status === 'Under Review' || doc.status === 'Uploaded') && (
                      <button
                        onClick={() => simulateVerifyDocument(doc.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-medium text-emerald-700 hover:bg-emerald-100"
                        title="Prototype helper: simulate Priya Sharma verifying this file"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Demo: Mark Verified</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* Upload / Replace Modal */}
      <AnimatePresence>
        {uploadModalDoc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setUploadModalDoc(null)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                    {uploadModalDoc.fileName ? 'Replace Document' : 'Upload Document'}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                    {uploadModalDoc.name}
                  </h3>
                </div>
                <button
                  onClick={() => setUploadModalDoc(null)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleConfirmUpload} className="mt-4 space-y-4">
                {/* Drag & Drop Zone */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) validateAndSelectFile(file, uploadModalDoc);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition ${
                    isDragging
                      ? 'border-blue-500 bg-blue-50/70'
                      : 'border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/30'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) validateAndSelectFile(file, uploadModalDoc);
                    }}
                  />
                  <UploadCloud className="h-8 w-8 text-blue-600" />
                  <p className="mt-2 text-sm font-semibold text-slate-800">
                    {selectedFile ? selectedFile.name : 'Click to select or drag & drop a file'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Accepted: {uploadModalDoc.acceptedFormats} (max {uploadModalDoc.maxSizeMB} MB)
                  </p>
                </div>

                {/* Quick Demo Sample File Button */}
                <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                  <span className="text-slate-500">Testing without a local PDF handy?</span>
                  <button
                    type="button"
                    onClick={handleQuickDemoSampleFile}
                    className="font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Attach Sample Demo PDF
                  </button>
                </div>

                {fileError && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {fileError}
                  </p>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Optional note for Priya Sharma
                  </label>
                  <textarea
                    rows={2}
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    placeholder="e.g., Uploaded January electricity bill showing landlord name clearly."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setUploadModalDoc(null)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132D52]"
                  >
                    {uploadModalDoc.fileName ? 'Submit Replacement' : 'Upload & Submit'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
