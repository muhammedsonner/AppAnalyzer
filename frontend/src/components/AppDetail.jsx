import placeHolder from "../assets/placeHolder.svg";
import { Star, MessageSquare, Brain } from "lucide-react";
import InfoCard from "./InfoCard";

const AppDetail = ({ applicationName }) => {
  return (
    <div className="w-full px-4 sm:px-10 py-4">
      {/* APP ICON & INFOS */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-stretch sm:gap-10">
        {/* ICON */}
        <div className="shrink-0">
          <img
            src={placeHolder}
            alt="Uygulama ikonu"
            className="size-36 sm:size-48"
          />
        </div>
        {/* INFOS */}
        <div className="min-w-0 flex flex-1 flex-col text-white">
          <h1 className="font-bold text-2xl sm:text-3xl">{applicationName}</h1>
          {/* BOTTOM INFOS */}
          <div className="w-full sm:w-2/3 flex items-center mt-auto">
            <InfoCard icon={Star} value="—" label="Google Play puanı" />
            <InfoCard
              icon={MessageSquare}
              value="—"
              label="İncelenen yorum"
            />
            <InfoCard icon={Brain} value="Bekliyor" label="Genel duygu" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetail;
