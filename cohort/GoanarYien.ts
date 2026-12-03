interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
  }
  
  const me: CohortMember = {
    name: "Goanar Yien",
    location: "Kakuma, Kenya",
    goals: [
      "Master full-stack software engineering",
      "Build and deploy scalable web applications",
      "Collaborate effectively using professional Git workflows"
    ],
    githubUrl: "https://github.com/GoanarYien"
  };
  
  function introduce(member: CohortMember): string {
    return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ").toLowerCase()}.`;
  }
  
  console.log(introduce(me));