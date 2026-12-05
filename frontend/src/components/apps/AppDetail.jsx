import { useState } from "react";
import { Star, MessageSquare, Brain, Smartphone } from "lucide-react";
import InfoCard from "../common/InfoCard";

const sentimentLabels = {
  positive: "Pozitif",
  negative: "Negatif",
  neutral: "Nötr",
};

const AppDetail = ({ app }) => {
  const [failedIcon, setFailedIcon] = useState(null);

  if (!app) return null;

  const showFallback = !app.icon || failedIcon === app.icon;

  const sentimentText =
    app.analysis?.status === "completed"
      ? sentimentLabels[app.analysis.overall_sentiment] || "Tamamlandı"
      : "Bekliyor";

  return (
    <div className="w-full px-4 sm:px-10 py-4 bg-surface border border-border">
      {/* APP ICON & INFOS */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-stretch sm:gap-10">
        {/* ICON */}
        <div className="shrink-0">
          {showFallback ? (
            <div
              className="flex size-36 sm:size-48 items-center justify-center rounded-2xl border border-border bg-surface-secondary text-muted"
              aria-hidden="true"
            >
              <Smartphone className="size-16" />
            </div>
          ) : (
            <img
              src={app.icon}
              onError={() => setFailedIcon(app.icon)}
              alt={`${app.name} ikonu`}
              className="size-36 sm:size-48"
            />
          )}
        </div>
        {/* INFOS */}
        <div className="min-w-0 flex flex-1 flex-col ">
          <div className="flex flex-col gap-2">
            <h1 className="font-bold text-2xl sm:text-3xl text-foreground">
              {app.name}
            </h1>
            <p className="font-mono text-muted text-sm">{app.packageName}</p>
          </div>
          {/* BOTTOM INFOS */}
          <div className="w-full sm:w-2/3 flex items-center mt-auto">
            <InfoCard
              icon={Star}
              value={
                typeof app.rating === "number" ? app.rating.toFixed(1) : "-"
              }
              label="Google Play puanı"
            />
            <InfoCard
              icon={MessageSquare}
              value={Number(app.reviewCount ?? 0).toLocaleString("tr-TR")}
              label="İncelenen yorum"
            />
            <InfoCard icon={Brain} value={sentimentText} label="Genel duygu" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetail;
