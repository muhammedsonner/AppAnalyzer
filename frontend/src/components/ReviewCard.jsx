import { Star } from "lucide-react";

const ReviewCard = ({ text, rating = 5, date = "19.03.1903" }) => {
  return (
    <div className="mx-0 sm:mx-10 p-5 border rounded-xl items-center bg-stone-100">
      <div className="flex items-center gap-2">
        {/* yıldızlar */}
        <div className="flex items-center">
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              size={18}
              className={
                index < rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-transparent text-gray-400"
              }
            />
          ))}
        </div>
        <span className="text-sm text-gray-600">{date}</span>
      </div>
      <p className="mt-3">
        {text} Lorem ipsum, dolor sit amet consectetur adipisicing elit. A modi
        voluptates, mollitia optio recusandae quam!
      </p>
    </div>
  );
};

export default ReviewCard;
