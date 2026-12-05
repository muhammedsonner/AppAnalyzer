const InfoCard = ({ icon: Icon, value = "—", label }) => {
  return (
    <div className="flex w-1/3 min-w-0 shrink-0 flex-col items-center gap-1 px-2 py-5 text-center">
      <Icon size={24} className="shrink-0" aria-hidden="true" />
      <span className="w-full truncate text-lg font-semibold">{value}</span>
      <span className="w-full text-xs leading-snug text-white/75">{label}</span>
    </div>
  );
};

export default InfoCard;
