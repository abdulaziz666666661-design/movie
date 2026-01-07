import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqData = [
  { id: 1, question: "What is StreamVibe?", answer: "StreamVibe is a streaming platform with lots of movies and shows." },
  { id: 2, question: "How do I sign up for StreamVibe?", answer: "You can sign up by creating an account using your email." },
  { id: 3, question: "What is the StreamVibe free trial?", answer: "StreamVibe offers a 7-day free trial for new users." },
  { id: 4, question: "How much does StreamVibe cost?", answer: "The platform offers different pricing plans." },
  { id: 5, question: "How do I contact StreamVibe customer support?", answer: "You can reach support via email or live chat." },
  { id: 6, question: "What content is available on StreamVibe?", answer: "Movies, series, documentaries and more." },
  { id: 7, question: "What are the StreamVibe payment methods?", answer: "We accept debit cards, credit cards, and PayPal." },
  { id: 8, question: "How can I watch StreamVibe?", answer: "You can watch on mobile, TV, laptop or tablet." },
];

const Questions = () => {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="bg-black/95 text-white px-[50px] py-5">
      {/* title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Frequently Asked Questions</h1>
          <p className="text-gray-400 mt-2">
            Got questions? We've got answers! Check out our FAQ section to find answers.
          </p>
        </div>

        <button className="px-6 py-4 bg-red-600 text-white rounded-md hover:bg-white hover:text-red-600 transition hover:cursor-pointer">
          Ask a Question
        </button>
      </div>

      {/* faq list */}
      <div className="flex flex-wrap justify-between py-8">
        {faqData.map((item) => (
          <div key={item.id} className="w-[600px] mb-8">
            {/* question */}
            <div
              onClick={() => toggle(item.id)}
              className="flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-7">
                <h1 className="text-xl bg-[#161616] px-5 py-4 rounded-lg">
                  {String(item.id).padStart(2, "0")}
                </h1>
                <h2 className="text-lg">{item.question}</h2>
              </div>

              {openId === item.id ? <FaMinus /> : <FaPlus />}
            </div>

            {/* answer */}
            {openId === item.id && (
              <p className="text-gray-400 pl-[90px] pt-2 pb-5 animate-fade">
                {item.answer}
              </p>
            )}

            {/* line */}
            <div className="w-[600px] h-[1px] bg-gradient-to-r from-black via-red-600 to-black"></div>
          </div>
        ))}
      </div>
    </div>
    
  );
};

export default Questions;