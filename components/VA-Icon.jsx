import {
  Scale,
  Briefcase,
  Building2,
  Users,
  ShieldAlert,
  Landmark,
  UserCheck,
  MessageSquare,
  Search,
  Lock,
  Award,
  HeartHandshake,
  FileWarning,
  Clock,
  FileText,
  ShieldCheck,
} from "lucide-react";

/** Mapa nombre -> componente de ícono (lucide-react). */
const ICONS = {
  Scale,
  Briefcase,
  Building2,
  Users,
  ShieldAlert,
  Landmark,
  UserCheck,
  MessageSquare,
  Search,
  Lock,
  Award,
  HeartHandshake,
  FileWarning,
  Clock,
  FileText,
  ShieldCheck,
};

export default function VAIcon({ name, className = "h-5 w-5" }) {
  const Cmp = ICONS[name] || Scale;
  return <Cmp className={className} strokeWidth={1.6} aria-hidden="true" />;
}
