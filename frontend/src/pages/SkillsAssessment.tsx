import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

interface Topic {
  topicName: string;
  category: string;
  currentLevel: number;
}

export default function SkillsAssessment() {
  const navigate = useNavigate();
  const location = useLocation();

  const goal = location.state?.goal || "";

  const [topics, setTopics] = useState<Topic[]>([
    { topicName: "Arrays", category: "DSA", currentLevel: 5 },
    { topicName: "Strings", category: "DSA", currentLevel: 5 },
    { topicName: "Linked Lists", category: "DSA", currentLevel: 5 },
    { topicName: "Trees", category: "DSA", currentLevel: 5 },
    { topicName: "Graphs", category: "DSA", currentLevel: 5 },
    { topicName: "Dynamic Programming", category: "DSA", currentLevel: 5 },

    { topicName: "SQL", category: "Database", currentLevel: 5 },
    { topicName: "DBMS", category: "Database", currentLevel: 5 },

    { topicName: "Operating Systems", category: "Core CS", currentLevel: 5 },
    { topicName: "Computer Networks", category: "Core CS", currentLevel: 5 },
    { topicName: "Object-Oriented Programming (OOP)", category: "Core CS", currentLevel: 5 },

    { topicName: "System Design", category: "System Design", currentLevel: 5 },

    { topicName: "RESTful Services", category: "Backend", currentLevel: 5 },
    { topicName: "Spring Boot", category: "Backend", currentLevel: 5 },

    { topicName: "Git & GitHub", category: "General", currentLevel: 5 },
  ]);

  function updateLevel(index: number, level: number) {
    const copy = [...topics];
    copy[index].currentLevel = level;
    setTopics(copy);
  }

  async function generatePlan() {
    try {
      const response = await fetch("http://localhost:8080/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobDescription: goal,
          selfRatings: topics.map((t) => ({
            topicName: t.topicName,
            category: t.category,
            currentLevel: Math.ceil(t.currentLevel / 2), // 10 -> 5
          })),
        }),
      });

      if (!response.ok) {
        const err = await response.text();
        alert(err);
        return;
      }

      const analyzedTopics = await response.json();

      // Later you can call /api/setup here.
      console.log(analyzedTopics);

      navigate("/dashboard", {
        state: {
          analyzedTopics,
        },
      });

    } catch (e) {
      console.error(e);
      alert("Something went wrong.");
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="font-display text-5xl mb-2">
          Rate Your Skills
        </h1>

        <p className="mb-10 text-lg opacity-70">
          Goal: <strong>{goal}</strong>
        </p>

        {topics.map((topic, index) => (
          <div
            key={topic.topicName}
            className="border-2 border-foreground bg-card shadow-brutal p-6 mb-6"
          >
            <div className="flex justify-between mb-5">

              <div>
                <h2 className="text-2xl font-bold">
                  {topic.topicName}
                </h2>

                <p>{topic.category}</p>
              </div>

              <div className="text-xl font-bold">
                {topic.currentLevel}/10
              </div>

            </div>

            <div className="flex gap-2 flex-wrap">

              {[1,2,3,4,5,6,7,8,9,10].map(level=>(
                <button
                  key={level}
                  onClick={()=>updateLevel(index,level)}
                  className={`w-11 h-11 border-2 border-foreground font-bold transition

                  ${
                    topic.currentLevel===level
                    ? "bg-primary text-cream"
                    : "bg-cream hover:bg-mustard"
                  }

                  `}
                >
                  {level}
                </button>
              ))}

            </div>

          </div>
        ))}

        <div className="flex justify-end mt-10">

          <button
            onClick={generatePlan}
            className="bg-primary text-cream px-8 py-4 border-2 border-foreground shadow-brutal font-bold uppercase tracking-widest"
          >
            Generate My Plan →
          </button>

        </div>

      </div>

    </div>
  );
}