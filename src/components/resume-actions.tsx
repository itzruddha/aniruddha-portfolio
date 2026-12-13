"use client";
import { useState } from "react";
import { DownloadSimple, ArrowSquareOut, Eye, X, Printer } from "@phosphor-icons/react";
import { resumeUrl } from "@/data/portfolio";
export function ResumeActions() {
  const [preview,setPreview] = useState(false);
  return <>
    <div className="resume-actions"><a className="button button-lime" href={resumeUrl} download><DownloadSimple weight="bold" />Download PDF</a><button className="button button-outline" type="button" aria-expanded={preview} aria-controls="pdf-preview" onClick={() => setPreview(!preview)}>{preview ? <X /> : <Eye />}{preview ? "Close preview" : "Preview PDF"}</button><button className="text-link print-button" type="button" onClick={() => window.print()}><Printer />Print résumé</button></div>
    {preview && <div className="pdf-preview" id="pdf-preview"><p>PDF not displaying? <a href={resumeUrl} target="_blank" rel="noopener noreferrer">Open it in a new tab <ArrowSquareOut /></a></p><iframe src={resumeUrl + "#view=FitH"} title="Aniruddha Mandal résumé PDF preview" /></div>}
  </>;
}
