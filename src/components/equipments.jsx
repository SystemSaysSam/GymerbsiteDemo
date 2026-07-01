import './equipments.css'
import { TbBarbell, TbRun, TbBike, TbYoga, TbWeight, TbHeartbeat } from 'react-icons/tb'
import { MdFitnessCenter, MdDirectionsBike, MdSportsGymnastics, MdPool } from 'react-icons/md'

const equipments = [
    { id: 1,  icon: <TbBarbell />,          name: 'Barbell',          trains: 'Chest · Back · Legs',           info: 'Foundation of strength training. Used for squats, deadlifts, bench press.' },
    { id: 2,  icon: <MdFitnessCenter />,    name: 'Dumbbells',        trains: 'Full Body',                     info: 'Versatile free weights for isolation and compound movements.' },
    { id: 3,  icon: <TbWeight />,           name: 'Cable Machine',    trains: 'Chest · Arms · Back',           info: 'Constant tension training. Ideal for flyes, rows and tricep pushdowns.' },
    { id: 4,  icon: <MdSportsGymnastics />, name: 'Leg Press',        trains: 'Quads · Glutes · Hamstrings',   info: 'Heavy lower body loading without spinal compression.' },
    { id: 5,  icon: <TbRun />,             name: 'Treadmill',         trains: 'Cardio · Endurance',            info: 'Burn calories, improve heart health and build stamina.' },
    { id: 6,  icon: <TbYoga />,            name: 'Pull-up Bar',       trains: 'Back · Biceps · Core',          info: 'Best bodyweight movement for upper body width and grip strength.' },
    { id: 7,  icon: <TbBarbell />,         name: 'Adjustable Bench',  trains: 'Chest · Shoulders · Arms',      info: 'Flat, incline and decline positions for complete chest development.' },
    { id: 8,  icon: <TbHeartbeat />,       name: 'Rowing Machine',    trains: 'Cardio · Back · Arms',          info: 'Full body cardio with low joint impact. Burns up to 600 cal/hr.' },
    { id: 9,  icon: <TbWeight />,          name: 'Kettlebell',        trains: 'Full Body · Core',              info: 'Dynamic swings and flows for power, endurance and fat loss.' },
    { id: 10, icon: <MdFitnessCenter />,   name: 'Smith Machine',     trains: 'Chest · Legs · Shoulders',      info: 'Guided barbell for safe heavy lifting without a spotter.' },
    { id: 11, icon: <MdDirectionsBike />,  name: 'Stationary Bike',   trains: 'Cardio · Quads · Glutes',       info: 'Low impact cardio. Great for warm-ups and active recovery.' },
    { id: 12, icon: <TbWeight />,          name: 'Preacher Curl',     trains: 'Biceps',                        info: 'Isolates the bicep fully. Builds peak and thickness effectively.' },
    { id: 13, icon: <MdSportsGymnastics />,name: 'Dip Bar',           trains: 'Triceps · Chest · Shoulders',   info: 'Bodyweight pressing for tricep mass and lower chest development.' },
    { id: 14, icon: <TbBarbell />,         name: 'Landmine',          trains: 'Core · Shoulders · Back',       info: 'Rotational strength training. Great for athletes and functional fitness.' },
    { id: 15, icon: <TbHeartbeat />,       name: 'GHD Machine',       trains: 'Glutes · Hamstrings · Core',    info: 'Builds posterior chain strength and core stability simultaneously.' },
    { id: 16, icon: <TbRun />,            name: 'Battle Ropes',       trains: 'Cardio · Arms · Core',          info: 'High intensity conditioning. Builds explosive power and endurance.' },
]

export function Equipment() {
    return (
        <section id="equipment">
            <div className="equipment-section">
                <div className="equipment-header">
                    <p className="equipment-tag">What We Have</p>
                    <h2 className="equipment-title">Available Equipment</h2>
                    <p className="equipment-subtitle">Everything you need. Nothing you don't.</p>
                </div>
                <div className="equipment-grid">
                    {equipments.map(eq => (
                        <div className="eq-card" key={eq.id}>
                            <div className="eq-icon-wrap">
                                {eq.icon}
                            </div>
                            <div className="eq-info">
                                <h3 className="eq-name">{eq.name}</h3>
                                <p className="eq-trains">{eq.trains}</p>
                                <p className="eq-desc">{eq.info}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}