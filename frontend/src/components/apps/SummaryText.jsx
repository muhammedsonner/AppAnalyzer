import { MessageSquareText } from "lucide-react";

const SummaryText = ({ summaryText }) => {
  return (
    <div className="mx-0 sm:mx-10 flex flex-col items-start gap-4 rounded-xl border border-accent/50 bg-accent-subtle p-5 text-foreground shadow-sm sm:flex-row sm:items-center">
      <MessageSquareText size={36} className="shrink-0 text-accent-hover" />
      <p className="flex-1 leading-relaxed text-foreground">
        {summaryText ||
          "Bu uygulama için değerlendirme özeti henüz oluşturulmadı (analiz bekleniyor)."}
      </p>
    </div>
  );
};

export default SummaryText;
