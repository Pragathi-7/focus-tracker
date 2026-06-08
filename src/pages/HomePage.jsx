import { useEffect, useState } from "react";

import Header from "../components/dashboard/Header";
import DateCard from "../components/dashboard/DateCard";
import StreakCard from "../components/dashboard/StreakCard";
import TodoEditor from "../components/dashboard/TodoEditor";
import TodoProgress from "../components/dashboard/TodoProgress";
import FocusPreviewCard from "../components/dashboard/FocusPreviewCard";
import AnalyticsPreviewCard from "../components/dashboard/AnalyticsPreviewCard";
import TotalFocusTime from "../components/dashboard/TotalFocusTime";

function HomePage() {
  const [personalTasks, setPersonalTasks] = useState(() => {
    return JSON.parse(
      localStorage.getItem("personalTasks")
    ) || [];
  });

  const [professionalTasks, setProfessionalTasks] =
    useState(() => {
      return JSON.parse(
        localStorage.getItem("professionalTasks")
      ) || [];
    });

  const [streak, setStreak] = useState(
    Number(localStorage.getItem("streak")) || 0
  );

  const totalTasks =
    personalTasks.length + professionalTasks.length;

  const completedTasks = [
    ...personalTasks,
    ...professionalTasks,
  ].filter((task) => task.completed).length;

  const percentage =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks / totalTasks) * 100
        );

  useEffect(() => {
    localStorage.setItem(
      "personalTasks",
      JSON.stringify(personalTasks)
    );
  }, [personalTasks]);

  useEffect(() => {
    localStorage.setItem(
      "professionalTasks",
      JSON.stringify(professionalTasks)
    );
  }, [professionalTasks]);

  useEffect(() => {
    const today = new Date()
      .toISOString()
      .split("T")[0];

    const analytics =
      JSON.parse(
        localStorage.getItem("weeklyAnalytics")
      ) || {};

    const focusTime =
      Number(localStorage.getItem("focusTime")) || 0;

    analytics[today] = {
      focusTime,
      completionPercentage: percentage,
    };

    localStorage.setItem(
      "weeklyAnalytics",
      JSON.stringify(analytics)
    );
  }, [percentage]);

  useEffect(() => {
    const today = new Date()
      .toISOString()
      .split("T")[0];

    const lastCompletedDate =
      localStorage.getItem(
        "lastCompletedDate"
      );

    if (
      totalTasks > 0 &&
      completedTasks === totalTasks
    ) {
      if (lastCompletedDate !== today) {
        const yesterday = new Date();

        yesterday.setDate(
          yesterday.getDate() - 1
        );

        const yesterdayString =
          yesterday.toISOString().split("T")[0];

        let newStreak = 1;

        if (
          lastCompletedDate ===
          yesterdayString
        ) {
          newStreak = streak + 1;
        }

        localStorage.setItem(
          "streak",
          newStreak
        );

        localStorage.setItem(
          "lastCompletedDate",
          today
        );

        setStreak(newStreak);
      }
    }
  }, [
    completedTasks,
    totalTasks,
    streak,
  ]);

  useEffect(() => {
    const today = new Date()
      .toISOString()
      .split("T")[0];

    const lastCompleted =
      localStorage.getItem(
        "lastCompletedDate"
      );

    if (!lastCompleted) return;

    const yesterday = new Date();

    yesterday.setDate(
      yesterday.getDate() - 1
    );

    const yesterdayString =
      yesterday.toISOString().split("T")[0];

    if (
      lastCompleted !== today &&
      lastCompleted !== yesterdayString
    ) {
      localStorage.setItem(
        "streak",
        0
      );

      setStreak(0);
    }
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8F6FF",
        padding: "30px",
      }}
    >
      <Header />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr 1fr",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <DateCard />
        <DateCard type="day" />
        <StreakCard streak={streak} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "2fr 1fr",
          gap: "25px",
          marginTop: "30px",
          alignItems: "start",
        }}
      >
        <div>
          <TodoEditor
            personalTasks={personalTasks}
            setPersonalTasks={
              setPersonalTasks
            }
            professionalTasks={
              professionalTasks
            }
            setProfessionalTasks={
              setProfessionalTasks
            }
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "1fr 1fr",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            <FocusPreviewCard />
            <AnalyticsPreviewCard />
          </div>
        </div>

        <div>
          <TodoProgress
            personalTasks={personalTasks}
            setPersonalTasks={
              setPersonalTasks
            }
            professionalTasks={
              professionalTasks
            }
            setProfessionalTasks={
              setProfessionalTasks
            }
            percentage={percentage}
          />

          <TotalFocusTime />
        </div>
      </div>
    </div>
  );
}

export default HomePage;