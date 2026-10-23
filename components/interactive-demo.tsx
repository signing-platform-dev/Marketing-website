"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

type Stage = 0 | 1 | 2 | 3;
type SignatureMode = "type" | "draw";
type SampleDocument = "agreement" | "confirmation";

const stages = [
  { title: "Prepare", description: "Choose an example document" },
  { title: "Review", description: "Read what the customer sees" },
  { title: "Sign", description: "Try a sample signature" },
  { title: "Complete", description: "See the administrator view" },
] as const;

const samplePeople = ["Ama Mensah", "Kojo Asante", "Esi Boateng"];

const documentContent: Record<SampleDocument, { title: string; subtitle: string; clauses: string[] }> = {
  agreement: {
    title: "Customer service agreement",
    subtitle: "Sample Bank · Service desk",
    clauses: [
      "The customer has reviewed the description of the requested banking service.",
      "The service team will provide the next steps through the bank's usual customer channels.",
      "A copy of this example agreement is shown solely to demonstrate the signing journey.",
    ],
  },
  confirmation: {
    title: "Account details confirmation",
    subtitle: "Sample Bank · Customer records",
    clauses: [
      "The customer has reviewed the fictional contact details presented in this example.",
      "The service team will explain any further verification required for a real account update.",
      "This sample confirmation does not change any real account or customer record.",
    ],
  },
};

export function InteractiveDemo() {
  const [stage, setStage] = useState<Stage>(0);
  const [person, setPerson] = useState(samplePeople[0]);
  const [documentType, setDocumentType] = useState<SampleDocument>("agreement");
  const [reviewed, setReviewed] = useState(false);
  const [signatureMode, setSignatureMode] = useState<SignatureMode>("type");
  const [typedSignature, setTypedSignature] = useState("");
  const [hasDrawing, setHasDrawing] = useState(false);
  const [drawnSignatureUrl, setDrawnSignatureUrl] = useState("");
  const [completedTime, setCompletedTime] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);

  const document = documentContent[documentType];
  const focusByStage = [
    { title: "Choose a document and customer", text: "Your choices will appear in the sample agreement." },
    { title: "Review the example agreement", text: "Check the document preview, then confirm you have reviewed it." },
    { title: "Add your sample signature", text: "Type your name or sign with your finger, mouse or stylus." },
    { title: "See the completed example", text: "Review the sample record, or start again with another document." },
  ] as const;
  const hasSignature = signatureMode === "type"
    ? typedSignature.trim().length >= 2
    : hasDrawing;

  function startDrawing(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (stage !== 2 || signatureMode !== "draw") return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    const rect = canvas.getBoundingClientRect();
    context.lineWidth = 3.2;
    context.strokeStyle = "#28324b";
    context.lineCap = "round";
    context.lineJoin = "round";
    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    const y = (event.clientY - rect.top) * (canvas.height / rect.height);
    context.beginPath();
    context.arc(x, y, 1.6, 0, Math.PI * 2);
    context.fillStyle = "#28324b";
    context.fill();
    context.beginPath();
    context.moveTo(x, y);
    drawingRef.current = true;
    setHasDrawing(true);
  }

  function continueDrawing(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current || signatureMode !== "draw") return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    context.lineTo(
      (event.clientX - rect.left) * (canvas.width / rect.width),
      (event.clientY - rect.top) * (canvas.height / rect.height),
    );
    context.stroke();
    setHasDrawing(true);
  }

  function stopDrawing() {
    drawingRef.current = false;
  }

  function clearDrawing() {
    const canvas = canvasRef.current;
    canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
    drawingRef.current = false;
    setHasDrawing(false);
    setDrawnSignatureUrl("");
  }

  function restart() {
    setStage(0);
    setPerson(samplePeople[0]);
    setDocumentType("agreement");
    setReviewed(false);
    setSignatureMode("type");
    setTypedSignature("");
    setCompletedTime("");
    clearDrawing();
  }

  function finishSigning() {
    if (!hasSignature) return;
    setDrawnSignatureUrl(signatureMode === "draw" ? canvasRef.current?.toDataURL("image/png") ?? "" : "");
    setCompletedTime(
      new Intl.DateTimeFormat("en-GB", {
        day: "numeric", month: "short", year: "numeric",
        hour: "2-digit", minute: "2-digit",
      }).format(new Date()),
    );
    setStage(3);
  }

  return (
    <div className="sim-demo" id="demo-workspace">
      <div className="sim-demo-frame">
        <div className="sim-demo-topbar">
          <div className="sim-demo-topbar-left">
            <span className="sim-demo-appmark" aria-hidden="true">S</span>
            <div>
              <strong>Signy guided demo</strong>
              <span>Sample Bank · Customer signing</span>
            </div>
          </div>
          <span className="sim-demo-mode">Safe, fictional demo</span>
        </div>

        <div className="sim-demo-progress" aria-label="Demo progress">
          {stages.map((item, index) => (
            <div
              key={item.title}
              className={`sim-demo-progress-step ${index === stage ? "is-current" : ""} ${index < stage ? "is-complete" : ""}`}
              aria-current={index === stage ? "step" : undefined}
            >
              <span className="sim-demo-progress-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="sim-demo-progress-label">{item.title}</span>
              {index === stage && <span className="sim-demo-progress-active" aria-hidden="true">Current</span>}
            </div>
          ))}
        </div>

        <div className="sim-demo-grid">
          <div className="sim-demo-control-panel" aria-live="polite" aria-atomic="false">
            <div className="sim-demo-panel-heading">
              <span className="sim-demo-overline">Step {stage + 1} of 4</span>
              <h2>{stages[stage].title}</h2>
              <p>{stages[stage].description}</p>
            </div>
            <div className="sim-demo-focus">
              <span className="sim-demo-focus-label">Your next action</span>
              <h3>{focusByStage[stage].title}</h3>
              <p>{focusByStage[stage].text}</p>
            </div>

            {stage === 0 && (
              <div className="sim-demo-form">
                <p className="sim-demo-help">
                  Imagine you are helping a customer at a bank service desk.
                </p>
                <label htmlFor="sample-document-type">Document</label>
                <select
                  id="sample-document-type"
                  value={documentType}
                  onChange={(event) => { setDocumentType(event.target.value as SampleDocument); setReviewed(false); }}
                >
                  <option value="agreement">Customer service agreement</option>
                  <option value="confirmation">Account details confirmation</option>
                </select>
                <label htmlFor="sample-recipient">Example customer</label>
                <select
                  id="sample-recipient"
                  value={person}
                  onChange={(event) => { setPerson(event.target.value); setReviewed(false); }}
                >
                  {samplePeople.map((name) => <option key={name} value={name}>{name}</option>)}
                </select>
                <p className="sim-demo-local-note">Only sample information is used. Nothing is sent to a server.</p>
                <button className="sim-demo-primary" type="button" onClick={() => setStage(1)}>
                  Prepare sample document
                </button>
              </div>
            )}

            {stage === 1 && (
              <div className="sim-demo-form">
                <p className="sim-demo-help">
                  You are now viewing the agreement as {person}.
                </p>
                <div className="sim-demo-info sim-demo-document-summary">
                  <span className="sim-demo-summary-caption">Ready to review</span>
                  <strong>{document.title}</strong>
                  <p>Prepared for {person}</p>
                  <a href="#sim-demo-document" className="sim-demo-jump-link">View sample document</a>
                </div>
                <label className="sim-demo-check">
                  <input
                    type="checkbox"
                    checked={reviewed}
                    onChange={(event) => setReviewed(event.target.checked)}
                  />
                  <span>I have reviewed the fictional example and understand this is only a simulation.</span>
                </label>
                <div className="sim-demo-buttons">
                  <button className="sim-demo-secondary" type="button" onClick={() => setStage(0)}>
                    Back
                  </button>
                  <button className="sim-demo-primary" type="button" disabled={!reviewed} onClick={() => setStage(2)}>
                    Continue to signing
                  </button>
                </div>
              </div>
            )}

            {stage === 2 && (
              <div className="sim-demo-form">
                <p className="sim-demo-help">
                  Pick whichever signing method feels most natural.
                </p>
                <div className="sim-demo-sign-tabs" role="group" aria-label="Choose a sample signature method">
                  <button
                    type="button"
                    className={signatureMode === "type" ? "is-active" : ""}
                    aria-pressed={signatureMode === "type"}
                    onClick={() => { clearDrawing(); setSignatureMode("type"); }}
                  >
                    Type signature
                  </button>
                  <button
                    type="button"
                    className={signatureMode === "draw" ? "is-active" : ""}
                    aria-pressed={signatureMode === "draw"}
                    onClick={() => { setHasDrawing(false); setSignatureMode("draw"); }}
                  >
                    Draw signature
                  </button>
                </div>
                {signatureMode === "type" ? (
                  <>
                    <label htmlFor="sim-demo-signature">Sample signature</label>
                    <input
                      id="sim-demo-signature"
                      value={typedSignature}
                      maxLength={72}
                      onChange={(event) => setTypedSignature(event.target.value)}
                      placeholder={person}
                      autoComplete="off"
                    />
                    <div className="sim-demo-signature-preview" aria-live="polite">
                      <small>Signature preview</small>
                      <strong>{typedSignature.trim() || "Your sample signature"}</strong>
                    </div>
                  </>
                ) : (
                  <div>
                    <div className="sim-demo-canvas-label">
                      <span>Draw in the box</span>
                      <button type="button" onClick={clearDrawing}>Clear</button>
                    </div>
                    <canvas
                      ref={canvasRef}
                      className="sim-demo-canvas"
                      width={700}
                      height={180}
                      aria-label="Sample signature drawing area. Use the Type signature option for keyboard input."
                      onPointerDown={startDrawing}
                      onPointerMove={continueDrawing}
                      onPointerUp={stopDrawing}
                      onPointerCancel={stopDrawing}
                      onLostPointerCapture={stopDrawing}
                    />
                  </div>
                )}
                <p className="sim-demo-smallprint">This is a visual example only. No digital certificate, legal signature or completed file is generated.</p>
                <div className="sim-demo-buttons">
                  <button className="sim-demo-secondary" type="button" onClick={() => { clearDrawing(); setStage(1); }}>Back</button>
                  <button className="sim-demo-primary" type="button" disabled={!hasSignature} onClick={finishSigning}>
                    Complete sample signing
                  </button>
                </div>
              </div>
            )}

            {stage === 3 && (
              <div className="sim-demo-form">
                <div className="sim-demo-complete-badge">Sample signing completed</div>
                <h3 className="sim-demo-success-title">You finished the walkthrough.</h3>
                <p className="sim-demo-help">
                  The fictional document is complete. Here is how this example could appear to an administrator.
                </p>
                <div className="sim-demo-record">
                  <div className="sim-demo-record-row"><span>Job</span><strong>SB-DEMO-1042</strong></div>
                  <div className="sim-demo-record-row"><span>Document</span><strong>{document.title}</strong></div>
                  <div className="sim-demo-record-row"><span>Signer</span><strong>{person}</strong></div>
                  <div className="sim-demo-record-row"><span>Status</span><strong className="sim-demo-status">Completed in demo</strong></div>
                  <div className="sim-demo-record-row"><span>Time</span><strong>{completedTime}</strong></div>
                </div>
                <p className="sim-demo-smallprint">
                  This is an illustrative administration view, not your live tenant portal. No record was saved or transferred.
                </p>
                <div className="sim-demo-buttons">
                  <button className="sim-demo-secondary" type="button" onClick={restart}>Try again</button>
                  <Link className="sim-demo-primary" href="/request-demo">Request a live demo</Link>
                </div>
              </div>
            )}
          </div>

          <div className="sim-demo-document-panel">
            <div className="sim-demo-document-toolbar">
              <div>
                <span>Document preview</span>
                <strong>SB-DEMO-1042</strong>
              </div>
              <span className="sim-demo-document-tag">Fictional example</span>
            </div>

            <div className="sim-demo-document-wrap" id="sim-demo-document">
              <article className="sim-demo-paper" aria-label="Fictional signing document">
                <div className="sim-demo-paper-header">
                  <div className="sim-demo-paper-brand">S<span>B</span></div>
                  <div>
                    <strong>Sample Bank</strong>
                    <small>Illustrative document only</small>
                  </div>
                </div>

                <div className="sim-demo-paper-rule" />
                <p className="sim-demo-paper-reference">Reference: SB-DEMO-1042</p>
                <h3>{document.title}</h3>
                <p className="sim-demo-paper-subtitle">{document.subtitle}</p>

                <div className="sim-demo-paper-detail">
                  <span>Customer</span><strong>{person}</strong>
                </div>
                <div className="sim-demo-paper-detail">
                  <span>Purpose</span><strong>Sample signing walkthrough</strong>
                </div>

                <h4>Summary of the agreement</h4>
                <ol>
                  {document.clauses.map((clause) => <li key={clause}>{clause}</li>)}
                </ol>

                <div className="sim-demo-paper-signature">
                  <span>Customer signature</span>
                  {stage === 3 ? (
                    signatureMode === "draw" && drawnSignatureUrl ? (
                      <Image
                        className="sim-demo-paper-signature-art"
                        src={drawnSignatureUrl}
                        alt="Sample handwritten signature drawn in this browser"
                        width={260}
                        height={70}
                        unoptimized
                      />
                    ) : (
                      <strong className="sim-demo-paper-signed">{typedSignature.trim()}</strong>
                    )
                  ) : (
                    <em>Awaiting sample signature</em>
                  )}
                  <div className="sim-demo-paper-line" />
                  <small>{stage === 3 ? `Example completed · ${completedTime}` : "Sign using the guided panel"}</small>
                </div>

                <div className="sim-demo-paper-footer">
                  Demonstration only — not an actual bank document or legally binding signature.
                </div>
              </article>
            </div>
            <div className="sim-demo-document-bottom">
              <span>Sample Bank and every customer shown here are fictional.</span>
              <span>Not a real signing transaction</span>
            </div>
          </div>
        </div>
      </div>

      <div className="sim-demo-after">
        <p>Want to see the real product with your organization&apos;s workflow?</p>
        <Link href="/request-demo">Arrange a personalized demonstration</Link>
      </div>
    </div>
  );
}
