import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Image as ImageIcon,
  Info,
  Laptop,
  Layers,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MousePointerClick,
  Palette,
  Phone,
  QrCode,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Video,
  Wrench,
  X,
  Facebook,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';

const ICON_MAP = {
  'file-text': FileText,
  palette: Palette,
  laptop: Laptop,
  'qr-code': QrCode,
  'book-open': BookOpen,
  globe: Globe,
  video: Video,
  eye: Eye,
  target: Target,
  'shield-check': ShieldCheck,
  cpu: Cpu,
  lightbulb: Lightbulb,
  wrench: Wrench,
  'mouse-pointer-click': MousePointerClick,
  'badge-check': BadgeCheck,
  smartphone: Smartphone,
  layers: Layers,
  briefcase: Briefcase,
  award: Award,
  sparkles: Sparkles,
  phone: Phone,
  mail: Mail,
  'map-pin': MapPin,
  send: Send,
  info: Info,
  menu: Menu,
  x: X,
  'external-link': ExternalLink,
  'check-circle': CheckCircle2,
  'arrow-right': ArrowRight,
  'arrow-left': ArrowLeft,
  image: ImageIcon,
  'message-circle': MessageCircle,
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube
};

export function Icon({ name, size = 22, strokeWidth = 1.9, className = '' }) {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

export function WhatsAppIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GooglePlayIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.61 1.814L13.793 12 3.61 22.186a1.47 1.47 0 0 1-.46-1.07V2.884c0-.417.175-.792.46-1.07Z"
        fill="currentColor"
      />
      <path
        d="M17.245 8.548L13.793 12l3.452 3.452 3.9-2.228a1.404 1.404 0 0 0 0-2.448l-3.9-2.228Z"
        fill="currentColor"
        opacity="0.82"
      />
      <path
        d="M17.245 15.452L13.793 12 3.61 22.186c.385.374.96.464 1.482.166l12.153-6.9Z"
        fill="currentColor"
        opacity="0.65"
      />
      <path
        d="M17.245 8.548L5.092 1.648A1.414 1.414 0 0 0 3.61 1.814L13.793 12l3.452-3.452Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}
