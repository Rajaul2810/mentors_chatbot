import React, { useEffect, useState } from 'react'
import { CRITERION_LABELS, CriterionKey } from '../lib/writingFeedback'

interface UserInfo {
    name: string;
    email: string;
    phone: string;
}

interface WritingProgressData {
    averageScore: number;
    writingLevel: string;
    totalSubmissions: number;
    criterionAverages?: Partial<Record<CriterionKey, number>>;
}

interface SpeakingProgressData {
    speakingAverageScore: number;
    speakingLevel: string;
    speakingTotalSubmissions: number;
}

type Props = {
    ieltsModule: string;
    userInfo?: UserInfo | null;
};

const emptyUser: UserInfo = { name: '', email: '', phone: '' };

const WritingProgess = ({ ieltsModule, userInfo = null }: Props) => {
    const [storedUser, setStoredUser] = useState<UserInfo>(emptyUser);

    useEffect(() => {
        if (userInfo?.phone) return;
        const storedUserInfo = localStorage.getItem('userInfo');
        if (storedUserInfo) {
            setStoredUser(JSON.parse(storedUserInfo));
        }
    }, [userInfo]);

    const user = userInfo?.phone ? userInfo : storedUser;

    const [WritingProgressData, setWritingProgressData] = useState<WritingProgressData>({
        averageScore: 0,
        writingLevel: '',
        totalSubmissions: 0,
        criterionAverages: {},
    });
    const [SpeakingProgressData, setSpeakingProgressData] = useState<SpeakingProgressData>({
        speakingAverageScore: 0,
        speakingLevel: '',
        speakingTotalSubmissions: 0
    });

    useEffect(() => {
        if (!user?.phone) return;

        let cancelled = false;

        if (ieltsModule === 'writing') {
            const fetchWritingProgress = async () => {
                try {
                    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/writing/progress`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ mysqlUserId: Number(user.phone), name: user.name, email: user.email, phone: user.phone })
                    })
                    if (!response.ok || cancelled) return;
                    const data = await response.json();
                    if (cancelled) return;
                    setWritingProgressData({
                        averageScore: data.averageScore || 0,
                        writingLevel: data.writingLevel || 'Beginner',
                        totalSubmissions: data.totalSubmissions || 0,
                        criterionAverages: data.criterionAverages || {},
                    });
                } catch (error) {
                    console.error('Error fetching writing progress:', error);
                }
            }
            fetchWritingProgress();

        } else if (ieltsModule === 'speaking') {
            const fetchSpeakingProgress = async () => {
                try {
                    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/speaking/progress`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ mysqlUserId: Number(user.phone), name: user.name, email: user.email, phone: user.phone })
                    })
                    if (!response.ok || cancelled) return;
                    const data = await response.json();
                    if (cancelled) return;
                    setSpeakingProgressData({
                        speakingAverageScore: data.speakingAverageScore || 0,
                        speakingLevel: data.speakingLevel || 'Beginner',
                        speakingTotalSubmissions: data.speakingTotalSubmissions || 0
                    });
                } catch (error) {
                    console.error('Error fetching speaking progress:', error);
                }
            }
            fetchSpeakingProgress();
        }

        return () => {
            cancelled = true;
        };
    }, [user?.phone, user?.name, user?.email, ieltsModule]);

    const criterionKeys = Object.keys(WritingProgressData.criterionAverages || {}) as CriterionKey[];
    const hasCriterionTrend = ieltsModule === 'writing' && criterionKeys.length > 0;

    return (
        <div className="mb-6 space-y-3">
            <div className="grid grid-cols-3 gap-2 md:gap-3">
                <div className="flex items-center justify-center gap-1 bg-writing-soft border border-border rounded-xl py-2.5 px-2 md:px-4">
                    <span className="text-muted text-xs sm:text-sm">Level:</span>
                    <span className="text-foreground text-xs sm:text-sm font-bold">
                        {ieltsModule === 'writing' ? WritingProgressData.writingLevel || '—' : SpeakingProgressData.speakingLevel || '—'}
                    </span>
                </div>
                <div className="flex items-center justify-center gap-1 bg-listening-soft border border-border rounded-xl py-2.5 px-2 md:px-4">
                    <span className="text-muted text-xs sm:text-sm">Avg:</span>
                    <span className="text-foreground text-xs sm:text-sm font-bold">
                        {ieltsModule === 'writing'
                          ? Number(WritingProgressData.averageScore || 0).toFixed(1)
                          : (SpeakingProgressData.speakingAverageScore * 10).toFixed(1) + '%'}
                    </span>
                </div>
                <div className="flex items-center justify-center gap-1 bg-speaking-soft border border-border rounded-xl py-2.5 px-2 md:px-4">
                    <span className="text-muted text-xs sm:text-sm">Total:</span>
                    <span className="text-foreground text-xs sm:text-sm font-bold">
                        {ieltsModule === 'writing' ? WritingProgressData.totalSubmissions : SpeakingProgressData.speakingTotalSubmissions}
                    </span>
                </div>
            </div>

            {hasCriterionTrend && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {(Object.keys(CRITERION_LABELS) as CriterionKey[]).map((key) => {
                        const value = WritingProgressData.criterionAverages?.[key];
                        if (value == null) return null;
                        return (
                            <div key={key} className="bg-background border border-border rounded-xl px-2.5 py-2 text-center">
                                <p className="text-[10px] sm:text-[11px] font-semibold text-muted truncate">
                                    {CRITERION_LABELS[key]}
                                </p>
                                <p className="text-sm font-bold text-foreground tabular-nums">
                                    {Number(value).toFixed(1)}
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    )
}

export default WritingProgess
