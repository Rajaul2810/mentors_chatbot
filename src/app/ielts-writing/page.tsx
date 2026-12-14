'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaPaperPlane } from 'react-icons/fa';
import { LuHistory, LuPenLine } from 'react-icons/lu';
import WritingProgess from '../components/WritingProgess';
import AssessmentResult from '../components/AssessmentResult';
import UserInfoModal from '../components/UserInfoModal';
import WritingHistory from '../components/WritingHistory';
import HandwritingUpload from '../components/HandwritingUpload';
import {
  AssessmentData,
  mapSubmissionToAssessment,
} from '../lib/writingFeedback';

interface Question {
  title: string;
  id: string;
}

interface UserInfo {
  name: string;
  email: string;
  phone: string;
}

type Tab = 'practice' | 'history';

const IELTSWriting = () => {
  const [answer, setAnswer] = useState('');
  const [question, setQuestion] = useState<Question | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<AssessmentData | null>(null);
  const [error, setError] = useState('');
  const [showUserModal, setShowUserModal] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('practice');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [historyResult, setHistoryResult] = useState<AssessmentData | null>(null);

  const resetPractice = () => {
    setAnswer('');
    setResponse(null);
    setIsSubmitted(false);
    setError('');
    setActiveTab('practice');
  };

  useEffect(() => {
    // Load user info from localStorage
    const storedUserInfo = localStorage.getItem('userInfo');
    if (storedUserInfo) {
      setUserInfo(JSON.parse(storedUserInfo));
    } else {
      setShowUserModal(true);
    }
  }, []);

  const handleUserInfoSave = (info: UserInfo) => {
    localStorage.setItem('userInfo', JSON.stringify(info));
    setUserInfo(info);
    setShowUserModal(false);
  };

  useEffect(() => {
    if (!userInfo?.phone) return;

    let cancelled = false;

    const fetchQuestion = async () => {
      try {
        setQuestion(null);
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/writing/question`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            mysqlUserId: Number(userInfo.phone),
            name: userInfo.name,
            email: userInfo.email,
            phone: userInfo.phone
          })
        });
        const data = await response.json();
        if (cancelled) return;
        if (data.question) {
          setQuestion(data.question);
        } else {
          console.error('Invalid question format:', data);
          setQuestion(null);
        }
      } catch (error) {
        console.error('Error fetching question:', error);
        if (!cancelled) setQuestion(null);
      }
    };

    const checkDailySubmissions = () => {
      const today = new Date().toDateString();
      const submissionData = localStorage.getItem('writingSubmissions');
      if (submissionData) {
        const { date, count } = JSON.parse(submissionData);
        if (date === today && count >= 2) {
          setError('You have reached your daily submission limit. Please try again tomorrow.');
        }
      }
    };

    fetchQuestion();
    checkDailySubmissions();

    return () => {
      cancelled = true;
    };
  }, [userInfo?.phone, userInfo?.name, userInfo?.email]);

  const handleSubmit = async () => {
    if (!userInfo) {
      setShowUserModal(true);
      return;
    }

    const today = new Date().toDateString();
    const submissionData = localStorage.getItem('writingSubmissions');
    let currentCount = 0;

    if (submissionData) {
      const { date, count } = JSON.parse(submissionData);
      if (date === today) {
        currentCount = count;
        if (currentCount >= 2) {
          setError('You have reached your daily submission limit. Please try again tomorrow.');
          return;
        }
      }
    }

    setIsLoading(true);
    setError('');

    try {
      const submitData = {
        message: answer,
        questionId: question?.id,
        questionTitle: question?.title,
        mysqlUserId: Number(userInfo.phone), // Using phone as mysqlUserId
        name: userInfo.name,
        email: userInfo.email,
        phone: userInfo.phone,
        taskType: "Task 2"
      };

      const responseData = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/writing`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submitData)
      });

      if (!responseData.ok) {
        if (responseData.status === 429) {
          throw new Error("You have reached your daily submission limit. Please try again tomorrow. 429");
        } else {
          throw new Error("Failed to submit your answer. Please try again. 400");
        }
      }

      const data = await responseData.json();
      const submission = data?.submission;
      if (submission) {
        setResponse(mapSubmissionToAssessment(submission));
      }

      setIsSubmitted(true);
      localStorage.setItem('writingSubmissions', JSON.stringify({
        date: today,
        count: currentCount + 1
      }));


    } catch (error) {
      if (error instanceof Error && error.message.includes('429')) {
        setError('You have reached your daily submission limit. Please try again tomorrow.');
      } else {
        console.error('Error submitting answer:', error);
        setError('Failed to submit your answer. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getRemainingSubmissions = () => {
    if (typeof window === 'undefined') return 2;

    const today = new Date().toDateString();
    try {
      const submissionData = localStorage.getItem('writingSubmissions');
      if (submissionData) {
        const { date, count } = JSON.parse(submissionData);
        if (date === today) {
          return Math.max(0, 2 - count);
        }
      }
    } catch (error) {
      console.error('Error accessing localStorage:', error);
    }
    return 2;
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6 sm:py-8">
      <UserInfoModal
        isOpen={showUserModal}
        onClose={() => setShowUserModal(false)}
        onSave={handleUserInfoSave}
      />
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary mb-4 transition-colors"
        >
          <FaArrowLeft className="text-xs" />
          All modules
        </Link>

        <div className="bg-surface border border-border rounded-2xl shadow-[var(--shadow-sm)] p-5 sm:p-8 mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-writing text-white flex items-center justify-center shadow-[var(--shadow-sm)] ring-4 ring-writing/15">
                <LuPenLine className="text-[22px]" strokeWidth={2.25} />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                  Writing Practice
                </h1>
                <p className="text-sm text-muted">
                  AI feedback on IELTS writing band criteria
                </p>
              </div>
            </div>
            <span className="text-sm text-muted bg-background border border-border px-3 py-1.5 rounded-lg self-start sm:self-auto">
              Submissions left today:{" "}
              <strong className="text-foreground">{getRemainingSubmissions()}</strong>
            </span>
          </div>

          <WritingProgess ieltsModule="writing" userInfo={userInfo} />

          <div
            role="tablist"
            aria-label="Writing sections"
            className="flex gap-1 p-1 mb-6 rounded-xl bg-background border border-border"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'practice'}
              onClick={() => {
                setActiveTab('practice');
                setHistoryResult(null);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'practice'
                  ? 'bg-surface text-foreground shadow-[var(--shadow-sm)]'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              <LuPenLine className="text-base" strokeWidth={2.25} />
              Answer question
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'history'}
              onClick={() => {
                setActiveTab('history');
                setHistoryResult(null);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'history'
                  ? 'bg-surface text-foreground shadow-[var(--shadow-sm)]'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              <LuHistory className="text-base" />
              History
            </button>
          </div>

          {activeTab === 'practice' && (
            <div role="tabpanel">
              <div className="bg-background border border-border rounded-xl p-4 mb-6">
                <h2 className="text-sm font-semibold text-foreground mb-2">Notes</h2>
                <ul className="list-disc pl-4 text-muted text-xs space-y-1.5">
                  <li>
                    আপনি প্রতিদিন মাত্র ২টি সাবমিশন করতে পারবেন। তাই ভালোভাবে প্রস্তুতি নিয়ে সময় নিয়ে সাবমিট করুন।
                  </li>
                  <li>
                    চ্যাটজিপিটি, ক্লড ইত্যাদি কোন AI টুল ব্যবহার করে উত্তর লিখবেন না।
                  </li>
                  <li>
                    আপনার উত্তর কমপক্ষে ৫০টি শব্দ হতে হবে। ৫০ শব্দের কম লিখলে আপনি সাবমিট বাটনে ক্লিক করতে পারবেন না।
                  </li>
                  <li>
                    সাবমিট করার পর দয়া করে আপনার উত্তর ভালোভাবে পর্যালোচনা করুন। আপনি কোথায় ভুল করেছেন তা বোঝার চেষ্টা করুন।
                  </li>
                  <li>
                    হাতে লেখা ছবি আপলোড করতে পারেন। Extract এর পর লেখা চেক/এডিট করে তারপর Submit করুন। ছবি সেভ হয় না।
                  </li>
                </ul>
              </div>

              {!isSubmitted && (
                <>
                  <div className="bg-background border border-border rounded-xl p-4 mb-6">
                    <h2 className="text-sm font-semibold text-foreground mb-2">
                      Question
                    </h2>
                    <p className="text-muted text-sm">
                      Write about the following topic:{" "}
                      <span className="font-semibold text-foreground">
                        {question?.title || "Loading question..."}
                      </span>
                    </p>
                  </div>

                  <HandwritingUpload
                    userInfo={userInfo}
                    disabled={isLoading}
                    onNeedLogin={() => setShowUserModal(true)}
                    onExtracted={(text) => {
                      setAnswer(text);
                      setError('');
                    }}
                  />

                  <div className="mb-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h2 className="text-sm font-semibold text-foreground">
                        Your answer
                      </h2>
                      <span className="text-[12px] text-muted font-medium">
                        Type here, or extract from a photo above
                      </span>
                    </div>
                    <textarea
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      className="w-full h-64 p-4 border border-border rounded-xl
                focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none
                bg-surface text-foreground placeholder:text-muted/60 transition-shadow"
                      placeholder="Write your answer here, or upload handwriting and extract text..."
                      disabled={isLoading}
                    />
                  </div>
                  <div className="flex justify-between items-center gap-4 flex-wrap">
                    <div className="text-sm text-muted">
                      Word count:{" "}
                      {answer.split(/\s+/).filter((word) => word.length > 0).length}
                    </div>
                    <button
                      onClick={handleSubmit}
                      disabled={
                        getRemainingSubmissions() <= 0 ||
                        isLoading ||
                        answer.trim().length === 0 ||
                        answer.trim().split(/\s+/).length < 50
                      }
                      className={`
                flex items-center gap-2
                ${
                  getRemainingSubmissions() <= 0 ||
                  answer.trim().split(/\s+/).length < 50
                    ? "bg-muted/40 cursor-not-allowed"
                    : "bg-primary hover:bg-primary-hover"
                }
                text-white font-semibold py-2.5 px-8 rounded-xl
                shadow-[var(--shadow-sm)]
                transition-colors duration-200
              `}
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          <span>Evaluating...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit</span>
                          <FaPaperPlane className="text-sm" />
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}

              {error && (
                <div className="mb-4 mt-4 p-3 bg-red-50 text-red-700 border border-red-100 rounded-xl text-sm">
                  {error}
                </div>
              )}

              {response && (
                <div className="mt-6">
                  <AssessmentResult data={response} />
                </div>
              )}

              {isSubmitted && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-xl flex items-center gap-2 font-medium transition-colors"
                    onClick={resetPractice}
                  >
                    <FaArrowLeft />
                    Write another answer
                  </button>
                  <button
                    type="button"
                    className="border border-border bg-background hover:bg-surface text-foreground px-4 py-2.5 rounded-xl flex items-center gap-2 font-medium transition-colors"
                    onClick={() => {
                      setActiveTab('history');
                      setHistoryResult(null);
                    }}
                  >
                    <LuHistory />
                    View history
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div role="tabpanel">
              {historyResult ? (
                <div>
                  <button
                    type="button"
                    onClick={() => setHistoryResult(null)}
                    className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary mb-4 transition-colors"
                  >
                    <FaArrowLeft className="text-xs" />
                    Back to history list
                  </button>
                  <AssessmentResult data={historyResult} />
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <h2 className="text-base font-semibold text-foreground">
                      Previous submissions
                    </h2>
                    <p className="text-sm text-muted mt-0.5">
                      Open any attempt to review your feedback and band scores.
                    </p>
                  </div>
                  <WritingHistory
                    key={userInfo?.phone || 'guest'}
                    userInfo={userInfo}
                    embedded
                    onOpenSubmission={(data) => {
                      setHistoryResult(data);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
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
