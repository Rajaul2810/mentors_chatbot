"use client";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaHistory, FaPaperPlane, FaPen } from "react-icons/fa";

import { useSelector } from "react-redux";
import AssessmentResult from "./AssessmentResult";
import HandwritingUpload from "./HandwritingUpload";
import WritingHistory from "./WritingHistory";
import WritingProgess from "./WritingProgess";
import { mapSubmissionToAssessment } from "./writingFeedback";

const IELTSWriting = () => {
  const { user } = useSelector((state) => state.auth);
  const [answer, setAnswer] = useState("");
  const [question, setQuestion] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState("practice");
  const [historyResult, setHistoryResult] = useState(null);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);

  const resetPractice = () => {
    setAnswer("");
    setResponse(null);
    setIsSubmitted(false);
    setError("");
    setActiveTab("practice");
  };

  useEffect(() => {
    const fetchQuestion = async () => {
      if (!user) return;

      try {
        const response = await fetch(
          `https://chatbotbackend.mentorslearning.com/api/writing/question`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              mysqlUserId: Number(user?.id),
              name: `${user?.first_name ? user?.first_name : ""} ${
                user?.last_name ? user?.last_name : ""
              }`,
              email: user?.email,
              phone: user?.phone,
            }),
          },
        );
        const data = await response.json();
        if (data.question) {
          setQuestion(data.question);
        } else {
          console.error("Invalid question format:", data);
          setQuestion(null);
        }
      } catch (error) {
        console.error("Error fetching question:", error);
        setQuestion(null);
      }
    };

    const checkDailySubmissions = () => {
      const today = new Date().toDateString();
      const submissionData = localStorage.getItem("writingSubmissions");
      if (submissionData) {
        const { date, count } = JSON.parse(submissionData);
        if (date === today && count >= 2) {
          setError(
            "You have reached your daily submission limit. Please try again tomorrow.",
          );
        }
      }
    };

    if (user) {
      fetchQuestion();
      checkDailySubmissions();
    }
  }, [user]);

  const handleSubmit = async () => {
    if (!user) {
      alert("User Not found");
      return;
    }

    const today = new Date().toDateString();
    const submissionData = localStorage.getItem("writingSubmissions");
    let currentCount = 0;

    if (submissionData) {
      const { date, count } = JSON.parse(submissionData);
      if (date === today) {
        currentCount = count;
        if (currentCount >= 2) {
          setError(
            "You have reached your daily submission limit. Please try again tomorrow.",
          );
          return;
        }
      }
    }

    setIsLoading(true);
    setError("");

    try {
      const submitData = {
        message: answer,
        questionId: question?.id,
        questionTitle: question?.title,
        mysqlUserId: Number(user?.id),
        name: `${user?.first_name ? user?.first_name : ""} ${
          user?.last_name ? user?.last_name : ""
        }`,
        email: user?.email,
        phone: user?.phone,
        taskType: "Task 1",
      };

      const responseData = await fetch(
        `https://chatbotbackend.mentorslearning.com/api/writing`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submitData),
        },
      );

      if (!responseData.ok) {
        if (responseData.status === 429) {
          throw new Error(
            "You have reached your daily submission limit. Please try again tomorrow.",
          );
        } else {
          throw new Error("Failed to submit your answer. Please try again.");
        }
      }

      const data = await responseData.json();
      const submission = data?.submission;
      if (submission) {
        setResponse(mapSubmissionToAssessment(submission));
      }

      setIsSubmitted(true);
      setHistoryRefreshKey((k) => k + 1);
      localStorage.setItem(
        "writingSubmissions",
        JSON.stringify({
          date: today,
          count: currentCount + 1,
        }),
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getRemainingSubmissions = () => {
    if (typeof window === "undefined") return 2;
    const today = new Date().toDateString();
    try {
      const submissionData = localStorage.getItem("writingSubmissions");
      if (submissionData) {
        const { date, count } = JSON.parse(submissionData);
        if (date === today) {
          return Math.max(0, 2 - count);
        }
      }
    } catch (error) {
      console.error("Error accessing localStorage:", error);
    }
    return 2;
  };

  return (
    <div className="tw-px-4 tw-py-4 tw-bg-gray-50">
      <div className="tw-max-w-4xl tw-mx-auto">
        <div className="tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-2xl tw-shadow-sm tw-p-5 tw-mb-4">
          <div className="tw-mb-5 tw-text-center">
            <h1 className="tw-text-2xl tw-font-bold tw-text-gray-800">
              Mentors&apos; Writing Practice
            </h1>
            <div className="tw-text-gray-500 tw-text-sm tw-mt-1 tw-font-medium">
              Submissions left today: {getRemainingSubmissions()}
            </div>
          </div>

          <WritingProgess
            ieltsModule="writing"
            isQuestionAvailable={question ? true : false}
          />

          <div
            role="tablist"
            aria-label="Writing sections"
            className="tw-flex tw-gap-1 tw-p-1 tw-mb-6 tw-rounded-xl tw-bg-gray-100 tw-border tw-border-gray-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "practice"}
              onClick={() => {
                setActiveTab("practice");
                setHistoryResult(null);
              }}
              className={`tw-flex-1 tw-flex tw-items-center tw-justify-center tw-gap-2 tw-py-2.5 tw-px-3 tw-rounded-lg tw-text-sm tw-font-semibold tw-transition-colors ${
                activeTab === "practice"
                  ? "tw-bg-white tw-text-gray-800 tw-shadow-sm"
                  : "tw-text-gray-500 hover:tw-text-gray-800"
              }`}
            >
              <FaPen className="tw-text-sm" />
              Answer question
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "history"}
              onClick={() => {
                setActiveTab("history");
                setHistoryResult(null);
              }}
              className={`tw-flex-1 tw-flex tw-items-center tw-justify-center tw-gap-2 tw-py-2.5 tw-px-3 tw-rounded-lg tw-text-sm tw-font-semibold tw-transition-colors ${
                activeTab === "history"
                  ? "tw-bg-white tw-text-gray-800 tw-shadow-sm"
                  : "tw-text-gray-500 hover:tw-text-gray-800"
              }`}
            >
              <FaHistory className="tw-text-sm" />
              History
            </button>
          </div>

          {activeTab === "practice" && (
            <div role="tabpanel">
              <div className="tw-bg-gray-50 tw-border tw-border-gray-200 tw-rounded-xl tw-p-4 tw-mb-6">
                <h2 className="tw-text-sm tw-font-semibold tw-mb-2 tw-text-gray-800">
                  Notes
                </h2>
                <ul className="tw-list-disc tw-text-gray-500 tw-text-xs tw-pl-4 tw-space-y-1.5">
                  <li>
                    আপনি প্রতিদিন মাত্র ২টি সাবমিশন করতে পারবেন। তাই ভালোভাবে
                    প্রস্তুতি নিয়ে সময় নিয়ে সাবমিট করুন।
                  </li>
                  <li>
                    চ্যাটজিপিটি, ক্লড ইত্যাদি কোন AI টুল ব্যবহার করে উত্তর
                    লিখবেন না।
                  </li>
                  <li>
                    আপনার উত্তর কমপক্ষে ৫০টি শব্দ হতে হবে। ৫০ শব্দের কম লিখলে
                    আপনি সাবমিট বাটনে ক্লিক করতে পারবেন না।
                  </li>
                  <li>
                    সাবমিট করার পর দয়া করে আপনার উত্তর ভালোভাবে পর্যালোচনা
                    করুন। আপনি কোথায় ভুল করেছেন তা বোঝার চেষ্টা করুন।
                  </li>
                  <li>
                    হাতে লেখা ছবি আপলোড করতে পারেন। Extract এর পর লেখা চেক/এডিট
                    করে তারপর Submit করুন। ছবি সেভ হয় না।
                  </li>
                </ul>
              </div>

              {!isSubmitted && (
                <>
                  <div className="tw-bg-gray-50 tw-border tw-border-gray-200 tw-rounded-xl tw-p-4 tw-mb-6">
                    <h2 className="tw-text-sm tw-font-semibold tw-mb-2 tw-text-gray-800">
                      Question
                    </h2>
                    <p className="tw-text-gray-500 tw-text-sm">
                      Write about the following topic:{" "}
                      <span className="tw-font-semibold tw-text-gray-800">
                        {question?.title || "Loading question..."}
                      </span>
                    </p>
                  </div>

                  <HandwritingUpload
                    disabled={isLoading}
                    onNeedLogin={() => alert("User Not found")}
                    onExtracted={(text) => {
                      setAnswer(text);
                      setError("");
                    }}
                  />

                  <div className="tw-mb-6">
                    <div className="tw-flex tw-items-center tw-justify-between tw-gap-2 tw-mb-2">
                      <h2 className="tw-text-sm tw-font-semibold tw-text-gray-800">
                        Your answer
                      </h2>
                      <span className="tw-text-xs tw-text-gray-500 tw-font-medium">
                        Type here, or extract from a photo above
                      </span>
                    </div>
                    <textarea
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      className="tw-w-full tw-h-64 tw-p-4 tw-border tw-border-gray-200 tw-rounded-xl
                    focus:tw-ring-2 focus:tw-ring-blue-200 focus:tw-border-blue-700 tw-outline-none
                    tw-bg-white tw-text-gray-700 tw-transition-shadow"
                      placeholder="Write your answer here, or upload handwriting and extract text..."
                      disabled={isLoading}
                      spellCheck="false"
                      autoCorrect="off"
                      autoComplete="off"
                      autoCapitalize="off"
                      data-gramm="false"
                      data-gramm-editor="false"
                      data-enable-grammarly="false"
                    />
                  </div>

                  <div className="tw-flex tw-justify-between tw-items-center tw-gap-4 tw-flex-wrap">
                    <div className="tw-text-sm tw-text-gray-500">
                      Word count:{" "}
                      {
                        answer.split(/\s+/).filter((word) => word.length > 0)
                          .length
                      }
                    </div>
                    <button
                      onClick={handleSubmit}
                      disabled={
                        getRemainingSubmissions() <= 0 ||
                        isLoading ||
                        answer.trim().length === 0 ||
                        answer.trim().split(/\s+/).length < 50
                      }
                      className={`tw-flex tw-items-center tw-gap-2
                    ${
                      getRemainingSubmissions() <= 0 ||
                      answer.trim().split(/\s+/).length < 50
                        ? "tw-bg-gray-300 tw-cursor-not-allowed"
                        : "tw-bg-blue-700 hover:tw-bg-blue-800"
                    }
                    tw-text-white tw-font-semibold tw-py-2.5 tw-px-8 tw-rounded-xl
                    tw-shadow-sm tw-transition-colors tw-duration-200
                  `}
                    >
                      {isLoading ? (
                        <>
                          <svg
                            className="tw-animate-spin tw-h-5 tw-w-5"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="tw-opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                            />
                            <path
                              className="tw-opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          <span>Evaluating...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit</span>
                          <FaPaperPlane className="tw-text-sm" />
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}

              {error && (
                <div className="tw-mb-4 tw-mt-4 tw-p-3 tw-bg-red-50 tw-text-red-700 tw-border tw-border-red-100 tw-rounded-xl tw-text-sm">
                  {error}
                </div>
              )}

              {response && (
                <div className="tw-mt-6">
                  <AssessmentResult data={response} />
                </div>
              )}

              {isSubmitted && (
                <div className="tw-mt-6 tw-flex tw-flex-wrap tw-gap-3">
                  <button
                    type="button"
                    className="tw-bg-blue-700 hover:tw-bg-blue-800 tw-text-white tw-px-4 tw-py-2.5 tw-rounded-xl tw-flex tw-items-center tw-gap-2 tw-font-medium tw-transition-colors"
                    onClick={resetPractice}
                  >
                    <FaArrowLeft />
                    Write another answer
                  </button>
                  <button
                    type="button"
                    className="tw-border tw-border-gray-200 tw-bg-white hover:tw-bg-gray-50 tw-text-gray-800 tw-px-4 tw-py-2.5 tw-rounded-xl tw-flex tw-items-center tw-gap-2 tw-font-medium tw-transition-colors"
                    onClick={() => {
                      setActiveTab("history");
                      setHistoryResult(null);
                    }}
                  >
                    <FaHistory />
                    View history
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "history" && (
            <div role="tabpanel">
              {historyResult ? (
                <div>
                  <button
                    type="button"
                    onClick={() => setHistoryResult(null)}
                    className="tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-text-gray-500 hover:tw-text-blue-700 tw-mb-4 tw-transition-colors"
                  >
                    <FaArrowLeft className="tw-text-xs" />
                    Back to history list
                  </button>
                  <AssessmentResult data={historyResult} />
                </div>
              ) : (
                <>
                  <div className="tw-mb-4">
                    <h2 className="tw-text-base tw-font-semibold tw-text-gray-800">
                      Previous submissions
                    </h2>
                    <p className="tw-text-sm tw-text-gray-500 tw-mt-0.5">
                      Open any attempt to review your feedback and band scores.
                    </p>
                  </div>
                  <WritingHistory
                    embedded
                    refreshKey={historyRefreshKey}
                    onOpenSubmission={(data) => {
                      setHistoryResult(data);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IELTSWriting;
