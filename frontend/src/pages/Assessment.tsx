import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Assessment() {

    const navigate = useNavigate();

    const [goal,setGoal]=useState("");

    async function analyzeRole(){

        if(goal.trim()===""){
            alert("Please enter your target role.");
            return;
        }

        navigate("/assessment/skills",{
            state:{
                goal
            }
        });

    }

    return(

        <div className="min-h-screen bg-background text-foreground">

            <div className="max-w-3xl mx-auto py-24 px-6">

                <div className="border-2 border-foreground bg-card shadow-brutal p-10">

                    <h1 className="font-display text-5xl font-black mb-4">

                        Tell us your goal

                    </h1>

                    <p className="text-foreground/70 mb-8">

                        Enter the role or company you're preparing for.
                        We'll build a personalized assessment.

                    </p>

                    <input

                        value={goal}

                        onChange={(e)=>setGoal(e.target.value)}

                        placeholder="Backend Developer at Amazon"

                        className="w-full border-2 border-foreground bg-cream p-4 text-lg"

                    />

                    <p className="mt-4 text-sm text-foreground/60">

                        Examples:
                        <br/>
                        SDE-1 at Google
                        <br/>
                        ML Engineer at NVIDIA
                        <br/>
                        Data Analyst at JP Morgan

                    </p>

                    <button

                        onClick={analyzeRole}

                        className="mt-8 bg-primary text-cream px-8 py-4 border-2 border-foreground shadow-brutal"

                    >

                        Analyze Role →

                    </button>

                </div>

            </div>

        </div>

    )

}

export default Assessment;