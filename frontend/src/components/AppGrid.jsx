import React from "react";
import AppCard from "./AppCard";

const AppGrid = ({ applications = [] }) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {/* sm den küçük ekranda tek bir kayıt, sm ekranda 2 kayıt lg ekranda 3 kayıt var aynı satırda */}
      {applications.map((app) => (
        <AppCard key={app.id} app={app} />
      ))}
    </div>
  );
};

export default AppGrid;
