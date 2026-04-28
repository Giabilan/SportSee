import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Greeting from "../components/greeting/greeting";
import NutritionPanel from "../components/nutritionPanel/nutritionPanel";
import ActivityChart from "../components/activityChart/activityChart";
import AverageSessionsChart from "../components/averageSessions/averageSessions";
import PerformanceChart from "../components/performanceChart/performanceChart";
import ScoreChart from "../components/scoreChart/scoreChart";

import {
  getUser,
  getUserActivity,
  getUserAverageSessions,
  getUserPerformance,
} from "../services/userService";

function Home() {
  const { id } = useParams();
  const navigate = useNavigate();

  const userId = Number(id);

  const [user, setUser] = useState(null);
  const [activityData, setActivityData] = useState([]);
  const [averageSessions, setAverageSessions] = useState([]);
  const [performance, setPerformance] = useState([]);

  const allowedUsers = [12, 18];
  const isValidUser = allowedUsers.includes(userId);

  useEffect(() => {
    if (!isValidUser) {
      navigate("/error", { replace: true });
      return;
    }

    async function fetchUser() {
      try {
        const userData = await getUser(userId);
        const activity = await getUserActivity(userId);
        const sessions = await getUserAverageSessions(userId);
        const performanceData = await getUserPerformance(userId);

        if (!userData) {
          throw new Error("User not found");
        }

        setUser(userData);
        setActivityData(activity);
        setAverageSessions(sessions);
        setPerformance(performanceData);
      } catch (error) {
        console.error("Backend error:", error);
        navigate("/server-error");
      }
    }

    fetchUser();
  }, [userId, isValidUser, navigate]);

  // Loader
  if (!user) {
    return (
      <div className="flex min-h-0 w-full min-w-0 flex-1 items-center justify-center p-[50px]">
        Chargement...
      </div>
    );
  }

  return (
    <section className="box-border flex min-h-0 w-full min-w-0 flex-1 flex-col p-[50px]">
      <Greeting userName={user.firstName} />

      <div className="flex w-full flex-1 gap-[30px]">
        <div className="flex h-full min-h-0 w-(--app-dashboard-charts-width) flex-col gap-[30px] [&>.activity-chart]:min-h-0 [&>.activity-chart]:flex-[0_0_50%]">
          <ActivityChart activity={activityData} />
          <div className="flex min-h-0 min-w-0 flex-1 basis-1/2 gap-[30px] *:h-full *:min-h-0 *:min-w-0 *:flex-1">
            <AverageSessionsChart sessions={averageSessions} />
            <PerformanceChart performance={performance} />
            <ScoreChart score={user.score} />
          </div>
        </div>
        <NutritionPanel nutrition={user.keyData} />
      </div>
    </section>
  );
}

export default Home;
