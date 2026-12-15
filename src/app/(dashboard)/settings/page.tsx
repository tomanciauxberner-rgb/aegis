"use client";

import { useState, useEffect } from "react";
import {
  Building2,
  Users,
  Key,
  Upload,
  Loader2,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { FileTextExtractor } from "@/components/settings/file-text-extractor";

function DataIngestionPanel() {
  const [text, setText] = useState("");
  const [sourceLabel, setSourceLabel] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [access, setAccess] = useState<"loading" | "allowed" | "denied">(
    "loading",
  );

  useEffect(() => {
    fetch("/api/me/can-contribute")
      .then((r) => (r.ok ? r.json() : Promise.reject(r)))
      .then((d) => setAccess(d.canContribute ? "allowed" : "denied"))
      .catch(() => setAccess("denied"));
  }, []);

  async function handleIngest() {
    if (text.trim().length < 50) {
      setError("Paste at least 50 characters of report text");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: text.trim(),
          sourceLabel: sourceLabel.trim() || undefined,
          sourceUrl: sourceUrl.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);
      setResult(data);
      if (data.inserted > 0) setText("");
    } catch (e: any) {
      setError(e.message ?? "Ingestion failed");
    } finally {
      setLoading(false);
    }
  }

  if (access !== "allowed") {
    return (
      <div className="bg-surface border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded bg-accent-soft flex items-center justify-center">
            <Upload className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-text">Data Ingestion</h2>
            <p className="text-xs text-text-muted">
              Contributor access required
            </p>
          </div>
        </div>
        {access === "loading" ? (
          <p className="text-sm text-text-dim">Checking access…</p>
        ) : (
          <div className="text-sm text-text-muted leading-relaxed">
            <p className="mb-2">
              Viewing Aegis is open to everyone. Contributing data — uploading
              reports and enriching the platform — is reserved for approved
              contributors, to protect the integrity of what we surface.
            </p>
            <p>
              If you&apos;d like to contribute, request access from the{" "}
              <a href="/" className="text-accent hover:underline">
                home page
              </a>
              . We&apos;ll be in touch.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded bg-accent-soft flex items-center justify-center">
          <Upload className="w-4 h-4 text-accent" />
        </div>
        <div>
          <h2 className="font-semibold">Data Ingestion — AI-Powered</h2>
          <p className="text-xs text-text-muted font-[family-name:var(--font-mono)]">
            Paste text from FRA reports — Claude extracts structured data points
            automatically
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-text-muted mb-1.5 uppercase tracking-wider">
              Source name · required
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 bg-bg border border-border rounded text-sm text-text focus:outline-none focus:border-accent transition-colors"
              placeholder="e.g. Roma Survey 2024"
              value={sourceLabel}
              onChange={(e) => setSourceLabel(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-muted mb-1.5 uppercase tracking-wider">
              HTTPS source URL · required
            </label>
            <input
              type="url"
              className="w-full px-3 py-2 bg-bg border border-border rounded text-sm text-text focus:outline-none focus:border-accent transition-colors"
              placeholder="https://fra.europa.eu/..."
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-muted mb-1.5 uppercase tracking-wider">
            Upload document
          </label>
          <p>
            Extraction sends submitted text to Anthropic. Use public sources
            only. Matched values require review before publication.
          </p>
          <FileTextExtractor
            onExtracted={(t, name) => {
              setText(t);
              if (name && !sourceLabel)
                setSourceLabel(name.replace(/\.[^.]+$/, ""));
            }}
            maxChars={30000}
          />
          <p className="text-[11px] text-text-dim mt-1.5">
            PDF, DOCX, TXT — text is extracted in your browser, then you can
            review it below before ingesting.
          </p>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-muted mb-1.5 uppercase tracking-wider">
            Report text (max 30,000 chars)
          </label>
          <textarea
            className="w-full px-3 py-2 bg-bg border border-border rounded text-sm text-text focus:outline-none focus:border-accent transition-colors"
            style={{
              height: 200,
              resize: "vertical",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              lineHeight: 1.6,
            }}
            placeholder={
              'Paste report text here...\n\nExample: "45% of respondents of African descent say they experienced racial discrimination in the 5 years before the survey. In Germany and Austria, it goes over 70%."'
            }
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-text-dim font-[family-name:var(--font-mono)]">
              {text.length.toLocaleString()} / 30,000
            </span>
            <button
              onClick={handleIngest}
              disabled={loading || text.trim().length < 50}
              className="flex items-center gap-2 px-4 py-2 bg-accent text-bg rounded text-sm font-semibold hover:bg-accent/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Extracting with
                  Claude…
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" /> Extract &amp; ingest
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-danger-soft border border-danger/30 rounded">
            <AlertTriangle className="w-4 h-4 text-danger flex-shrink-0" />
            <p className="text-sm text-danger">{error}</p>
          </div>
        )}

        {result && (
          <div className="p-4 bg-surface-2 border border-border rounded space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span className="text-sm font-semibold text-success">
                Extraction complete · pending review
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {[
                {
                  label: "Extracted",
                  value: result.extracted,
                  tone: "text-text",
                },
                {
                  label: "Text matches",
                  value: result.valid,
                  tone: "text-success",
                },
                {
                  label: "Unverified",
                  value: result.rejectedUnverified ?? 0,
                  tone:
                    (result.rejectedUnverified ?? 0) > 0
                      ? "text-danger"
                      : "text-text-dim",
                },
                {
                  label: "Inserted",
                  value: result.inserted,
                  tone: "text-text",
                },
                {
                  label: "Skipped",
                  value: result.skipped,
                  tone: "text-text-dim",
                },
              ].map((s) => (
                <div
                  key={s.label}
                  className="text-center p-2 bg-bg border border-border rounded"
                >
                  <div
                    className={`text-lg font-bold ${s.tone} font-[family-name:var(--font-mono)]`}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-text-muted">{s.label}</div>
                </div>
              ))}
            </div>

            {result.sourceTier && (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-text-muted">Source tier</span>
                <span
                  className={`px-2 py-0.5 rounded font-bold uppercase tracking-wider font-[family-name:var(--font-mono)] ${
                    result.sourceTier === "primary"
                      ? "bg-success/10 text-success border border-success/30"
                      : result.sourceTier === "secondary"
                        ? "bg-gold/10 text-gold border border-gold/30"
                        : "bg-surface-2 text-text-dim border border-border"
                  }`}
                >
                  {result.sourceTier}
                </span>
                {result.sourceTier !== "primary" && (
                  <span className="text-text-dim">
                    not a recognised authority domain, data points are flagged
                    accordingly
                  </span>
                )}
              </div>
            )}

            {(result.rejectedUnverified ?? 0) > 0 && (
              <div className="p-3 bg-danger-soft border border-danger/30 rounded space-y-2">
                <p className="text-xs font-semibold text-danger">
                  {result.rejectedUnverified} data point
                  {result.rejectedUnverified === 1 ? "" : "s"} rejected: the
                  quoted evidence could not be found verbatim in the source
                  text.
                </p>
                {result.rejections?.length > 0 && (
                  <div className="space-y-1">
                    {result.rejections.map((r: any, i: number) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-[11px] font-[family-name:var(--font-mono)]"
                      >
                        <span className="text-text-muted truncate max-w-[240px]">
                          {r.indicator}
                        </span>
                        <span className="text-text-dim">·</span>
                        <span className="text-danger">
                          {r.reason.replace(/_/g, " ")}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {result.preview?.length > 0 && (
              <div>
                <p className="text-xs text-text-muted uppercase tracking-wider mb-2 font-[family-name:var(--font-mono)]">
                  Preview
                </p>
                <div className="space-y-1">
                  {result.preview.map((p: any, i: number) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-xs font-[family-name:var(--font-mono)]"
                    >
                      <span className="text-text font-bold w-6">
                        {p.country}
                      </span>
                      <span className="text-text-muted">{p.group}</span>
                      <span className="text-text-dim">·</span>
                      <span className="text-text-muted">{p.sector}</span>
                      <span className="text-text-dim">·</span>
                      <span className="text-accent font-bold">{p.value}%</span>
                      <span className="text-text-dim">{p.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-1">
          Settings
        </h1>
        <p className="text-sm text-text-muted">
          Organization settings, team management, and data ingestion
        </p>
      </div>
      <div className="space-y-6">
        <DataIngestionPanel />
        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded bg-accent-soft flex items-center justify-center">
              <Building2 className="w-4 h-4 text-accent" />
            </div>
            <h2 className="font-semibold">Organization</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-text-muted mb-1.5 uppercase tracking-wider">
                Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 bg-bg border border-border rounded text-sm text-text focus:outline-none focus:border-accent transition-colors"
                placeholder="Organization name"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-text-muted mb-1.5 uppercase tracking-wider">
                Sector
              </label>
              <select className="w-full px-3 py-2 bg-bg border border-border rounded text-sm text-text focus:outline-none focus:border-accent transition-colors">
                <option value="">Select sector</option>
                <option value="employment">Employment / HR</option>
                <option value="education">Education</option>
                <option value="finance">Finance / Credit</option>
                <option value="insurance">Insurance</option>
                <option value="public">Public sector</option>
                <option value="law_enforcement">Law enforcement</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded bg-gold-soft flex items-center justify-center">
              <Users className="w-4 h-4 text-gold" />
            </div>
            <h2 className="font-semibold">Team members</h2>
          </div>
          <p className="text-sm text-text-muted">
            Invite team members to collaborate on FRIA assessments. Roles:
            Owner, Admin, Analyst, Viewer.
          </p>
        </div>
        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded bg-success-soft flex items-center justify-center">
              <Key className="w-4 h-4 text-success" />
            </div>
            <h2 className="font-semibold">API Access</h2>
          </div>
          <p className="text-sm text-text-muted">
            Generate API keys to access the Aegis Open Data API and integrate
            with your existing compliance tools.
          </p>
        </div>
      </div>
    </div>
  );
}
