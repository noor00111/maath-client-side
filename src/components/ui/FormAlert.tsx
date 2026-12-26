import { useI18n } from "@/i18n/LanguageProvider";

export function FormAlert({ message }: { message: string | null }) {
  const { known } = useI18n();
  if (!message) return null;

  return (
    <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
      {known(message)}
    </p>
  );
}
