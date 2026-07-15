import { useEffect,useState } from "react";

function Dashboard(){

    const [sessions,setSessions]=useState<any[]>([]);

    useEffect(()=>{

        fetch("http://localhost:8080/api/today")

        .then(res=>res.json())

        .then(data=>setSessions(data));

    },[]);

    async function complete(id:number){

        await fetch(`http://localhost:8080/api/complete/${id}`,{

            method:"POST"

        });

        setSessions(sessions.filter(s=>s.id!==id));

    }

    return(

        <div className="min-h-screen bg-background p-10">

            <h1 className="font-display text-6xl mb-10">

                Today's Plan

            </h1>

            <div className="grid gap-6">

                {sessions.map((session)=>(

                    <div

                    key={session.id}

                    className="border-2 border-foreground bg-card p-6 shadow-brutal">

                        <h2 className="text-2xl font-bold">

                            {session.topic.name}

                        </h2>

                        <p className="mt-2">

                            Duration : {session.recommendedHours} hours

                        </p>

                        <button

                        onClick={()=>complete(session.id)}

                        className="mt-6 bg-primary text-cream px-5 py-3 border-2 border-foreground">

                            Mark Complete

                        </button>

                    </div>

                ))}

            </div>

        </div>

    )

}

export default Dashboard;