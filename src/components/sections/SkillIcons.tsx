import {
  ArrowLeftRight,
  Bot,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  Globe,
  Layers,
  LayoutTemplate,
  MessageSquareCode,
  MonitorSmartphone,
  SearchCheck,
  Sparkles,
  Table2,
  Workflow,
  ClipboardList,
} from "lucide-react";
import type { SkillIconId } from "@/data/skills";

interface SkillIconProps {
  id: SkillIconId;
  className?: string;
}

/**
 * Recognisable official-style technology marks & accurate Lucide icons
 * for the Skills & Capabilities section.
 */
export function SkillIcon({ id, className = "h-[18px] w-[18px]" }: SkillIconProps) {
  switch (id) {
    case "c":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2Z" fill="#2563EB" opacity="0.92" />
          <path
            d="M15.6 9.4a4.4 4.4 0 1 0 0 5.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9.5 17.5c2 .6 4.7.5 6.4-.3" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8 14.5c2.7.8 6.5.6 8.3-.5" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6.8 19.6c3.5 1.3 8.4 1.1 10.8-.2" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12.6 4.2c1.2 1.8-.9 2.9-1.2 4.3-.3 1.2.6 2.1.6 2.1" stroke="#E76F00" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M15.2 6.2c.9 1.2-.6 2.1-.8 3.2" stroke="#E76F00" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M16.9 12.2c1.6-.2 2.7.4 2.5 1.6-.2 1.1-1.3 1.8-2.8 1.6" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 3C8.5 3 8.7 4.45 8.7 4.45V6.6H12.1V7.35H6.9S4.5 7.08 4.5 10.6C4.5 14.1 6.6 13.98 6.6 13.98H7.95V12.2S7.88 10.1 10 10.1H13.5S15.45 10.13 15.45 8.2V4.9S15.75 3 11.9 3ZM9.9 4.25C10.28 4.25 10.58 4.55 10.58 4.93C10.58 5.3 10.28 5.6 9.9 5.6C9.53 5.6 9.23 5.3 9.23 4.93C9.23 4.55 9.53 4.25 9.9 4.25Z"
            fill="#4B8BBE"
          />
          <path
            d="M12.1 21C15.5 21 15.3 19.55 15.3 19.55V17.4H11.9V16.65H17.1S19.5 16.92 19.5 13.4C19.5 9.9 17.4 10.02 17.4 10.02H16.05V11.8S16.12 13.9 14 13.9H10.5S8.55 13.87 8.55 15.8V19.1S8.25 21 12.1 21ZM14.1 19.75C13.72 19.75 13.42 19.45 13.42 19.07C13.42 18.7 13.72 18.4 14.1 18.4C14.47 18.4 14.77 18.7 14.77 19.07C14.77 19.45 14.47 19.75 14.1 19.75Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#F0DB4F" />
          <text
            x="12.4"
            y="16.7"
            textAnchor="middle"
            fill="#1E1B18"
            fontSize="9.8"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            letterSpacing="-0.3"
          >
            JS
          </text>
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#3178C6" />
          <text
            x="12.2"
            y="16.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            letterSpacing="-0.3"
          >
            TS
          </text>
        </svg>
      );

    case "html":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#E34F26" />
          <path
            d="M16.1 7.6H8l.25 3.1h7.6l-.55 5.4-3.3 1-3.3-1-.2-2.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "css":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#264DE4" />
          <path
            d="M8.1 7.6h7.8l-.4 3.1H9.4m5.85 0-.4 5.2-2.85.9-2.85-.9-.18-2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#0B0914" stroke="#E9E4F5" strokeWidth="1.35" />
          <path d="M8.8 16V8.2L17.2 18.8" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.4 8.2V13.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "redux":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="6.2" r="2" fill="#A855F7" />
          <circle cx="6.2" cy="16.4" r="2" fill="#A855F7" />
          <circle cx="17.8" cy="16.4" r="2" fill="#A855F7" />
          <path
            d="M12 6.2c3.8.5 6.8 3.6 5.8 10.2M6.2 16.4c.5-4.3 2.5-8.4 5.8-10.2M17.8 16.4c-3.3 2.5-8.3 2.5-11.6 0"
            stroke="#9333EA"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.4 20.2 7.1v9.8L12 21.6 3.8 16.9V7.1L12 2.4Z" fill="#539E43" />
          <path
            d="M9.4 14.9c.7.9 1.6 1.2 2.8 1.2 1.4 0 2.3-.7 2.3-1.8 0-1.1-.8-1.6-2.3-1.9-1.5-.3-2.1-.7-2.1-1.6 0-.9.8-1.5 1.9-1.5 1 0 1.8.3 2.3.9"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3.5c-4.4 0-7.5 2.7-7.5 6.3 0 2.3 1.2 4.3 3.2 5.4l.7 4.4c.1.6.7 1 1.3.9l2.3-.4 2.3.4c.6.1 1.2-.3 1.3-.9l.7-4.4c2-1.1 3.2-3.1 3.2-5.4 0-3.6-3.1-6.3-7.5-6.3Z"
            stroke="#60A5FA"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="9.6" cy="9.8" r="1" fill="#93C5FD" />
          <circle cx="14.4" cy="9.8" r="1" fill="#93C5FD" />
          <path d="M12 11.4v3.4" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 16.5c2.5-6.5 6.5-10.2 11-10.5 1.9-.1 3.5.7 4.5 2-2.2.3-3.6 1.2-4.6 2.8 1.5-.3 3.1.1 4.1 1.1-2.5.4-4.2 1.8-5.5 4.2-.8 1.5-2.1 2.2-3.7 2.1"
            stroke="#38BDF8"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M14.5 9.2h.01" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case "prisma":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.6 3.1 4.8 16.4c-.3.6 0 1.4.7 1.6l5.9 2.3c.5.2 1.1.1 1.5-.2l5.9-4.1c.6-.4.8-1.2.4-1.8L13.1 3.1c-.4-.6-1.2-.6-1.5 0Z"
            stroke="#E2E8F0"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12.3 4.2v15.9" stroke="#C084FC" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "neon":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.2" stroke="#34D399" strokeWidth="1.7" />
          <path
            d="M8.2 16.5V7.8l7.6 8.4V7.5"
            stroke="#6EE7B7"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M13.2 21c-.5.6-1.5.2-1.5-.5v-7.2h7.6c.8 0 1.2 1 .7 1.6L13.2 21Z"
            fill="#3ECF8E"
          />
          <path
            d="M10.8 3c.5-.6 1.5-.2 1.5.5v7.2H4.7c-.8 0-1.2-1-.7-1.6L10.8 3Z"
            fill="#24B47E"
          />
        </svg>
      );

    case "sql":
      return <Database className={`${className} text-[#C4B5FD]`} strokeWidth={1.7} />;

    case "springboot":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3.2a8.8 8.8 0 1 0 8.8 8.8"
            stroke="#6DB33F"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <path d="M12 3.2v6.6" stroke="#6DB33F" strokeWidth="1.85" strokeLinecap="round" />
          <path
            d="M13.2 16.4c3.4-.6 5.6-3.2 5.6-6.9-2.8.8-5.1 2.7-6 5.8"
            fill="#6DB33F"
            opacity="0.9"
          />
        </svg>
      );

    case "golang":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.2" y="6.2" width="19.6" height="11.6" rx="5.8" fill="#00ADD8" opacity="0.2" stroke="#00ADD8" strokeWidth="1.35" />
          <text
            x="12"
            y="14.7"
            textAnchor="middle"
            fill="#22D3EE"
            fontSize="7.6"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            letterSpacing="0.4"
          >
            GO
          </text>
        </svg>
      );

    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5C12.7 8.4 15.6 11.3 21.5 12C15.6 12.7 12.7 15.6 12 21.5C11.3 15.6 8.4 12.7 2.5 12C8.4 11.3 11.3 8.4 12 2.5Z"
            fill="url(#skill-gemini-grad)"
          />
          <defs>
            <linearGradient id="skill-gemini-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="52%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#E879F9" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "ai-integration":
      return <Cpu className={`${className} text-[#D8B4FE]`} strokeWidth={1.7} />;
    case "prompt":
      return <MessageSquareCode className={`${className} text-[#E879F9]`} strokeWidth={1.7} />;
    case "ai-workflow":
      return <Sparkles className={`${className} text-[#C084FC]`} strokeWidth={1.7} />;
    case "automation":
      return <Workflow className={`${className} text-[#A78BFA]`} strokeWidth={1.7} />;

    case "excel":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="7" y="3.5" width="13.5" height="17" rx="2.2" fill="#1D6F42" opacity="0.3" stroke="#22C55E" strokeWidth="1.2" />
          <path d="M12.5 7.5h6M12.5 12h6M12.5 16.5h6" stroke="#86EFAC" strokeWidth="1.2" strokeLinecap="round" />
          <rect x="3" y="5.5" width="10.5" height="13" rx="2" fill="#15803D" />
          <path d="M6.2 9.2 10.3 14.8M10.3 9.2 6.2 14.8" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case "spreadsheet":
      return <FileSpreadsheet className={`${className} text-[#86EFAC]`} strokeWidth={1.7} />;
    case "data-entry":
      return <ClipboardList className={`${className} text-[#C4B5FD]`} strokeWidth={1.7} />;
    case "data-processing":
      return <Layers className={`${className} text-[#A78BFA]`} strokeWidth={1.7} />;
    case "interactive-data":
      return <Table2 className={`${className} text-[#6EE7B7]`} strokeWidth={1.7} />;
    case "import-export":
      return <ArrowLeftRight className={`${className} text-[#93C5FD]`} strokeWidth={1.7} />;

    case "canva":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="skill-canva-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="9.6" fill="url(#skill-canva-grad)" />
          <path
            d="M14.7 9.4c-.6-.6-1.4-.9-2.4-.9-2.1 0-3.7 1.7-3.7 3.8 0 1.9 1.3 3.2 3.3 3.2 1.2 0 2.2-.5 3-1.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.95"
            strokeLinecap="round"
          />
        </svg>
      );

    case "uiux":
      return <LayoutTemplate className={`${className} text-[#D8B4FE]`} strokeWidth={1.7} />;
    case "responsive":
      return <MonitorSmartphone className={`${className} text-[#93C5FD]`} strokeWidth={1.7} />;
    case "web-mgmt":
      return <Globe className={`${className} text-[#A78BFA]`} strokeWidth={1.7} />;
    case "seo":
      return <SearchCheck className={`${className} text-[#F0ABFC]`} strokeWidth={1.7} />;
    case "content":
      return <FileText className={`${className} text-[#C4B5FD]`} strokeWidth={1.7} />;
    default:
      return <Bot className={`${className} text-[#C4B5FD]`} strokeWidth={1.7} />;
  }
}
