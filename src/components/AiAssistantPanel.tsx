import React, { useEffect, useState } from 'react';
import { Bot, Check, Copy, Info, ShieldAlert } from 'lucide-react';
import {
  ASSISTANT_ACTIONS,
  type AssistantActionId,
  buildContextualPrompt,
} from '../services/promptAssistantService';
import { getRoleConfig } from '../services/roleConfig';
import type {
  DocumentationSectionKey,
  DocumentationSectionRecord,
  EvidenceFileRecord,
  PracticeProject,
  ReflectionRecord,
  TeacherProfile,
} from '../types/praktika';
import { TextArea } from './ui';

interface AiAssistantPanelProps {
  activeSectionKey: DocumentationSectionKey;
  profile?: TeacherProfile;
  project: PracticeProject;
  sections: DocumentationSectionRecord[];
  evidence: EvidenceFileRecord[];
  reflection?: ReflectionRecord;
}

export function AiAssistantPanel({
  activeSectionKey,
  profile,
  project,
  sections,
  evidence,
  reflection,
}: AiAssistantPanelProps) {
  const roleMeta = getRoleConfig(project.role ?? profile?.role);
  const theme = roleMeta.theme;

  const [selectedAction, setSelectedAction] = useState<AssistantActionId>('improve_clarity');
  const [promptText, setPromptText] = useState<string>(() =>
    buildContextualPrompt({
      action: 'improve_clarity',
      activeSectionKey,
      profile,
      project,
      sections,
      evidence,
      reflection,
    })
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPromptText(
      buildContextualPrompt({
        action: selectedAction,
        activeSectionKey,
        profile,
        project,
        sections,
        evidence,
        reflection,
      })
    );
    setCopied(false);
    // Refresh automatically when user switches section tab or project
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSectionKey, project.id]);

  const handleGenerate = (action: AssistantActionId) => {
    setSelectedAction(action);
    const nextPrompt = buildContextualPrompt({
      action,
      activeSectionKey,
      profile,
      project,
      sections,
      evidence,
      reflection,
    });
    setPromptText(nextPrompt);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback selection copy
      const el = document.getElementById('ai-prompt-preview') as HTMLTextAreaElement | null;
      if (el) {
        el.select();
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    }
  };

  return (
    <div className="rounded-xl border border-[#E4EAF1] bg-white p-5 space-y-4">
      <div className="flex items-start justify-between gap-3 border-b border-[#E4EAF1] pb-3">
        <div className="flex items-center gap-2.5">
          <div className={`rounded-lg p-2 ${theme.badgePill}`}>
            <Bot className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className={`text-sm font-semibold ${theme.headingText}`}>
              Asisten Instruksi AI Praktik Baik
            </h3>
            <p className="text-xs text-[#718096]">
              Penyusun instruksi AI lokal dari catatan asli Anda — tanpa mengirim data otomatis ke luar.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2">
        {ASSISTANT_ACTIONS.map((act) => {
          const isActive = selectedAction === act.id;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => handleGenerate(act.id)}
              className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? theme.tabActive
                  : 'border border-[#E4EAF1] bg-[#F5F8FC] text-[#243447] hover:bg-[#E4EAF1]'
              }`}
            >
              {act.label}
            </button>
          );
        })}
      </div>

      <p className="text-xs leading-relaxed text-[#718096]">
        {ASSISTANT_ACTIONS.find((a) => a.id === selectedAction)?.description}
      </p>

      {/* Editable Prompt Preview */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="ai-prompt-preview" className="text-xs font-medium text-[#243447]">
            Pratinjau Instruksi AI (Dapat Anda sunting sebelum disalin)
          </label>
          <button
            type="button"
            onClick={() => handleGenerate(selectedAction)}
            className={`text-xs font-medium hover:underline ${theme.accentText}`}
          >
            Segarkan dari Draf Terbaru
          </button>
        </div>

        <TextArea
          id="ai-prompt-preview"
          rows={9}
          value={promptText}
          onChange={(e) => setPromptText(e.target.value)}
          className="font-mono text-xs leading-relaxed"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium ${theme.accentBtn}`}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Instruksi Disalin' : 'Salin Instruksi'}</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs text-[#718096]">
          <Info className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
          <span>Tempelkan ke asisten AI pilihan Anda secara manual.</span>
        </div>
      </div>

      <div className="rounded-lg border border-[#E8A23A]/40 bg-[#E8A23A]/10 p-3 flex items-start gap-2.5">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B4690E]" />
        <p className="text-xs leading-relaxed text-[#243447]">
          <strong>Prinsip Keaslian:</strong> Selalu periksa ulang saran AI. Jangan gunakan angka,
          kutipan siswa, atau bukti fiktif yang tidak pernah terjadi di kelas Anda. Pertahankan suara
          asli dan refleksi pribadi Anda.
        </p>
      </div>
    </div>
  );
}
