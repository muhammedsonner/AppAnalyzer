import { MessageSquareText } from "lucide-react";

const SummaryText = () => {
  return (
    <div className="mx-0 sm:mx-10 p-5 border rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-indigo-400">
      <MessageSquareText size={36} className="flex" />
      <div className="flex flex-1">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nisi commodi,
        tempora aut suscipit, ipsa doloremque facere explicabo labore nostrum
        debitis deserunt itaque mollitia quam obcaecati similique dolores
        perferendis nesciunt sunt, beatae qui! Qui vel itaque odit illo, soluta,
        autem esse accusantium sit maiores deleniti provident quam ipsum dicta
        voluptatem corrupti molestias dolor?
      </div>
    </div>
  );
};

export default SummaryText;
