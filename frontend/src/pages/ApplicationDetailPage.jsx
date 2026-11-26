import AppDetail from "../components/AppDetail";
import SummaryText from "../components/SummaryText";
import ReviewCard from "../components/ReviewCard";
import { MoveLeft } from "lucide-react";
import { Link } from "react-router-dom";

const ApplicationDetailPage = () => {
  return (
    <div className="mx-auto max-w-7xl grid gap-4 px-4 py-6 sm:px-6 bg-indigo-200">
      {/* BACK TO ALL APPS BUTTON */}
      <div className="flex border w-fit p-2 rounded-full text-indigo-400 bg-[#fffcf6] opacity-50 hover:opacity-100">
        <Link
          to="/applications"
          className="flex items-center gap-x-2 hover:cursor-pointer"
        >
          <MoveLeft size={16} /> Tüm Uygulamalar
        </Link>
      </div>
      <AppDetail />
      <SummaryText />
      <ReviewCard />
    </div>
  );
};

export default ApplicationDetailPage;
