import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function FullReport({ adherenceHistory }) {
  const navigate = useNavigate();
  const [timeFilter, setTimeFilter] = useState('weekly');
  const [stats, setStats] = useState({
    adherenceRate: 0,
    missedDoses: 0,
    trend: 0,
    weeklyData: []
  });

  useEffect(() => {
    calculateStats();
  }, [adherenceHistory, timeFilter]);

  const calculateStats = () => {
    if (!adherenceHistory || adherenceHistory.length === 0) {
      setStats({
        adherenceRate: 0,
        missedDoses: 0,
        trend: 0,
        weeklyData: [0, 0, 0, 0, 0, 0, 0]
      });
      return;
    }

    const now = new Date();
    let startDate = new Date();

    // Filter by time period
    if (timeFilter === 'weekly') {
      startDate.setDate(now.getDate() - 7);
    } else if (timeFilter === 'monthly') {
      startDate.setMonth(now.getMonth() - 1);
    } else {
      startDate = new Date(0); // All time
    }

    const filteredHistory = adherenceHistory.filter(
      record => new Date(record.takenTime) >= startDate
    );

    // Calculate adherence rate
    const totalDoses = filteredHistory.length;
    const takenCount = filteredHistory.filter(r => r.status === 'taken').length;
    const delayedCount = filteredHistory.filter(r => r.status === 'delayed').length;
    const missedCount = filteredHistory.filter(r => r.status === 'missed').length;
    const adherenceRate = totalDoses > 0 
      ? Math.round(((takenCount + delayedCount) / totalDoses) * 100) 
      : 0;

    // Calculate weekly data for chart
    const weeklyData = [0, 0, 0, 0, 0, 0, 0];
    if (timeFilter === 'weekly') {
      filteredHistory.forEach(record => {
        const dayOfWeek = new Date(record.takenTime).getDay();
        if (record.status === 'taken' || record.status === 'delayed') {
          weeklyData[dayOfWeek === 0 ? 6 : dayOfWeek - 1]++;
        }
      });
    }

    // Calculate trend (compare with previous period)
    const previousStartDate = new Date(startDate);
    if (timeFilter === 'weekly') {
      previousStartDate.setDate(previousStartDate.getDate() - 7);
    } else if (timeFilter === 'monthly') {
      previousStartDate.setMonth(previousStartDate.getMonth() - 1);
    }

    const previousHistory = adherenceHistory.filter(
      record => new Date(record.takenTime) >= previousStartDate && new Date(record.takenTime) < startDate
    );

    const previousTotal = previousHistory.length;
    const previousTaken = previousHistory.filter(r => r.status === 'taken' || r.status === 'delayed').length;
    const previousRate = previousTotal > 0 ? Math.round((previousTaken / previousTotal) * 100) : 0;
    const trend = adherenceRate - previousRate;

    setStats({
      adherenceRate,
      missedDoses: missedCount,
      trend,
      weeklyData
    });
  };

  const getChartHeight = (value) => {
    const max = Math.max(...stats.weeklyData, 1);
    return (value / max) * 100;
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="flex size-12 shrink-0 items-center justify-center text-text-light dark:text-text-dark"
        >
          <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
        </button>
        <h1 className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Full Progress Report
        </h1>
        <div className="w-12"></div>
      </div>

      {/* Time Filter Tabs */}
      <div className="flex px-4 py-3">
        <div className="flex h-12 flex-1 items-center justify-center rounded-full bg-surface-subtle-light dark:bg-surface-subtle-dark p-1.5">
          <button
            onClick={() => setTimeFilter('weekly')}
            className={`flex h-full grow items-center justify-center rounded-full px-4 text-sm font-medium transition-all ${
              timeFilter === 'weekly'
                ? 'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark shadow-sm'
                : 'text-subtext-light dark:text-subtext-dark'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setTimeFilter('monthly')}
            className={`flex h-full grow items-center justify-center rounded-full px-4 text-sm font-medium transition-all ${
              timeFilter === 'monthly'
                ? 'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark shadow-sm'
                : 'text-subtext-light dark:text-subtext-dark'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setTimeFilter('alltime')}
            className={`flex h-full grow items-center justify-center rounded-full px-4 text-sm font-medium transition-all ${
              timeFilter === 'alltime'
                ? 'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark shadow-sm'
                : 'text-subtext-light dark:text-subtext-dark'
            }`}
          >
            All Time
          </button>
        </div>
      </div>

      {/* Chart Card */}
      <div className="flex flex-wrap gap-4 px-4 py-3">
        <div className="flex min-w-72 flex-1 flex-col gap-4 rounded-xl border border-border-light dark:border-border-dark p-6 bg-card-light dark:bg-card-dark">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-light dark:text-text-dark text-base font-medium">
                Medication Adherence
              </p>
              <p className="text-subtext-light dark:text-subtext-dark text-sm">
                {timeFilter === 'weekly' ? 'This Week' : timeFilter === 'monthly' ? 'This Month' : 'All Time'}
              </p>
            </div>
            <p className="text-text-light dark:text-text-dark text-4xl font-bold">
              {stats.adherenceRate}%
            </p>
          </div>

          {/* Simple Bar Chart for Weekly View */}
          {timeFilter === 'weekly' && (
            <div className="flex flex-col gap-4 pt-4">
              <div className="flex items-end justify-around h-40 gap-2">
                {stats.weeklyData.map((value, index) => (
                  <div key={index} className="flex flex-col items-center flex-1 h-full justify-end">
                    <div 
                      className="w-full bg-primary rounded-t-lg transition-all"
                      style={{ height: `${getChartHeight(value)}%`, minHeight: value > 0 ? '8px' : '0' }}
                    ></div>
                  </div>
                ))}
              </div>
              <div className="flex justify-around">
                <p className="text-subtext-light dark:text-subtext-dark text-xs font-bold">Mon</p>
                <p className="text-subtext-light dark:text-subtext-dark text-xs font-bold">Tue</p>
                <p className="text-subtext-light dark:text-subtext-dark text-xs font-bold">Wed</p>
                <p className="text-subtext-light dark:text-subtext-dark text-xs font-bold">Thu</p>
                <p className="text-subtext-light dark:text-subtext-dark text-xs font-bold">Fri</p>
                <p className="text-subtext-light dark:text-subtext-dark text-xs font-bold">Sat</p>
                <p className="text-subtext-light dark:text-subtext-dark text-xs font-bold">Sun</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="flex flex-wrap gap-4 p-4 pt-1">
        <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
          <p className="text-text-light dark:text-text-dark text-base font-medium">
            Overall Adherence
          </p>
          <p className="text-text-light dark:text-text-dark text-3xl font-bold">
            {stats.adherenceRate}%
          </p>
        </div>
        <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
          <p className="text-text-light dark:text-text-dark text-base font-medium">
            Missed Doses
          </p>
          <p className="text-text-light dark:text-text-dark text-3xl font-bold">
            {stats.missedDoses}
          </p>
        </div>
      </div>

      {/* Trend Card */}
      <div className="flex flex-wrap gap-4 p-4 pt-0">
        <div className="flex w-full flex-col gap-2 rounded-xl p-6 border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
          <p className="text-text-light dark:text-text-dark text-base font-medium">
            Adherence Trend
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-text-light dark:text-text-dark text-3xl font-bold">
              {stats.trend > 0 ? 'Upward' : stats.trend < 0 ? 'Downward' : 'Stable'}
            </p>
            {stats.trend !== 0 && (
              <p className={`text-base font-medium ${stats.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {stats.trend > 0 ? '+' : ''}{stats.trend}%
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="h-5"></div>
    </div>
  );
}

export default FullReport;
