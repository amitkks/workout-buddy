import { useEffect } from "react";
import  {useWorkoutContext}  from "../hooks/useWorkoutContext.jsx";
import WorkoutDetails from "../components/WorkoutDetails.jsx"
import WorkoutForm from "../components/WorkoutForm.jsx"

const Home = () => {
    
    const {workouts, dispatch} = useWorkoutContext()

    useEffect(()=>{
        const fetchWorkouts = async () => {
            const response = await fetch("http://localhost:5001/api/workouts")
            const json = await response.json()
            if(response.ok){
                dispatch({type:'SET_WORKOUT', payload:json})
            }
            }
        fetchWorkouts();
    },[]);

    return (
        <div className="home">
            <div className="workouts">
                {workouts && workouts.map((workout)=>(
                    <WorkoutDetails key={workout._id} workout={workout} />
                ))}
            </div>
            <WorkoutForm />
        </div>
    )
}

export default Home;