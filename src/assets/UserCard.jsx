
import Surya from './images/surya.jpg'

export const userData = [

    {
        name: "Surya",
        city: "New York",
        description: "Front-end Developer",
        skills:
            ["UI designer", "Front-end-developer", "HTML", "CSS", "Javascript", "React", "Node"],
        Online: false,
        profile: './images/surya.jpg',

    },
    {
        name: "Aarav",
        city: "San Francisco",
        description: "UI/UX Engineer",
        skills: ["Figma", "TailwindCSS", "Vue.js", "React", "TypeScript"],
        Online: true,

    },
    {
        name: "Nisha",
        city: "Toronto",
        description: "Front-end Developer",
        skills: ["HTML", "CSS", "React", "Framer Motion", "TypeScript"],
        Online: false,
        profile: './images/surya.jpg',
    },
    {
        name: "Rohan",
        city: "Berlin",
        description: "Product Designer",
        skills: ["Figma", "Adobe XD", "UI Design", "Prototyping", "Illustrator"],
        Online: true,
        profile: "./images/rohan.jpg"
    },
];

function User(props) {

    return <div className="card-container">
        <span className={props.Online ? "pro online" : "pro offline"}>{props.Online ? "online" : "offline"}</span>
        <img className="image" src={Surya} alt="" />
        <h3>{props.name}</h3>
        <h3>{props.city} </h3>
        <p> Front-end-devleper</p>
        <div className='button'>
            <button className='primary'>message</button>
            <button className='primary outline'>Following</button>
        </div>
        <div className='skills'>
            <h6>Skills</h6>
            <ul> {props.skills.map((skills, index) => (
                <li key={index}>{skills}</li>
            ))}
            </ul>
        </div>


    </div>
}

const UserCard = () => {
    return (
        <>
            {
                userData.map((user, index) => (
                    <User key={index}
                        name={user.name}
                        city={user.city}
                        skills={user.skills}
                        Online={user.Online}
                    />

                )
                )}
        </>


    )
}

export default UserCard

// <User names="Surya" city="New York"
//             description="Front-end Developer" skills={["UI designer", "Front-end-developer", "HTML", "CSS", "Javascript", "React", "Node"]}
//             online={false} />

