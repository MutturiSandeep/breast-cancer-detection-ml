import { Card, CardContent } from '@/components/ui/card';
import { Github, Linkedin, Mail } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    email?: string;
    github?: string;
    linkedin?: string;
  };
}

const teamMembers: TeamMember[] = [
  {
    name: "Mr. M B R S S SANDEEP",
    role: " TEAM Lead",
    bio: "I’m Mutturi Bhaskara Rama Satya Sai Sandeep, a passionate and motivated Team Lead with a solid foundation in Data Science, Machine Learning. I specialize in managing projects from concept to deployment, currently leading a research-based breast cancer detection project using machine learning. I believe in team collaboration, innovation, and driving impactful results",
    image: "https://ibb.co/jPxfsHpT",
    social: {
      email: "sandeepmutturi143@gmail.com",
      github: "https://github.com/MutturiSandeep",
      linkedin: "https://www.linkedin.com/in/mutturi-bhaskara-rama-satya-sai-sandeeep/"
    }
  },
  {
    name: "Mr. K VISWANADHA RAJU",
    role: "",
    bio: "K. Viswanadha Raju is a Python and Machine Learning enthusiast with a keen interest in AI technologies. He enjoys working on practical projects and is always eager to learn and grow in the field of data science",
    image: "https://media.licdn.com/dms/image/v2/D5603AQEePEpNQny26A/profile-displayphoto-shrink_800_800/B56ZYYw_lmGoAc-/0/1744172220610?e=1749686400&v=beta&t=45hVIQ_FRnFDZ3LMGQjY8z3ZTEbZPQN5xdvPY6sDD3M",
    social: {
      email: "kothapalliviswanadh7@gmail.com",
      github: "https://github.com/vishwanad",
      linkedin: "https://www.linkedin.com/in/kothapalli-viswanadha-27a0b0281?trk=contact-info"
    }
  },
  {
    name: "Mr. KALYANA TIRUPATHI RAO",
    role: "Data Preprocessing",
    bio: "Dedicated Data Science student with a strong foundation in statistics, mathematics, and computer science. Proficient in Python and experienced in data mining, machine learning, visualisation and big data technologies. Demonstrates strong teaching, leadership, and problem-solving skills. Experienced in event coordination and management support. Skilled in critical thinking and communication, passionate about using data to solve real-world problems, and eager to apply expertise to drive informed decision-making.",
    image: "https://avatars.githubusercontent.com/u/104759985?v=4",
    social: {
      email: "kalyanatirupathirao@gmail.com",
      github: "https://github.com/kalyana-tirupathi-rao",
      linkedin: "https://www.linkedin.com/in/kalyana-tirupathi-rao/"
    }
  },
  {
    name: "S ANVESH REDDY",
    role: "",
    bio: "S Anvesh Reddy is a driven and ambitious developer with a strong foundation in programming and a passion for innovative solutions. With a keen interest in software development, Anvesh is always looking to expand his skills and contribute to exciting projects.",
    image: "https://media.licdn.com/dms/image/v2/D4D03AQFo02isrfq58A/profile-displayphoto-shrink_800_800/B4DZYY0bhvHIAg-/0/1744173121224?e=1749686400&v=beta&t=sKk1Cj4naTUcd3CfqAfFbQjzlB2KKaA1NhMXzoa0gT4",
    social: {
      email: "anveshreddyseelam830@gmail.com",
      github: "https://github.com/SEELAMANVESHREDDY",
      linkedin: "https://www.linkedin.com/in/seelam-anvesh-reddy"
    }
  },
  {
    name: "Y DORA BABU",
    role: "",
    bio: "Y. DORA BABU  is a passionate developer skilled in Python, HTML, and CSS, with a strong interest in software development and problem-solving.",
    image: "https://media.licdn.com/dms/image/v2/D5603AQFxCnf-zJeboA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1728229113896?e=1749686400&v=beta&t=RMkDcB6TFWpSESJlXlQFg0qQbTS9E79hkO-iYpWD4dg",
    social: {
      email: "dorababuyenmula123@gmail.com",
      github: "https://github.com/Dora4446",
      linkedin: "https://www.linkedin.com/in/dorababu-yenmula-01b201278"
    }
  }
];

const TeamMemberCard = ({ member }: { member: TeamMember }) => {
  return (
    <Card className="card-hover overflow-hidden">
      <CardContent className="p-0">
        <div className="aspect-square overflow-hidden">
          <img 
            src={member.image} 
            alt={member.name} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <h3 className="font-bold text-lg">{member.name}</h3>
          <p className="text-primary text-sm mb-2">{member.role}</p>
          <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
          <div className="flex space-x-3">
            {member.social.email && (
              <a href={`mailto:${member.social.email}`} className="text-foreground hover:text-primary transition-colors" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            )}
            {member.social.github && (
              <a href={member.social.github} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            )}
            {member.social.linkedin && (
              <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const Team = () => {
  return (
    <div className="container mx-auto py-12 px-4 max-w-6xl">
      <div className="space-y-4 mb-12 text-center">
        <h1 className="text-4xl font-bold">Our Team</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Meet the dedicated professionals working together to improve breast cancer detection through technology
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => (
          <TeamMemberCard key={index} member={member} />
        ))}
      </div>
    </div>
  );
};

export default Team;
