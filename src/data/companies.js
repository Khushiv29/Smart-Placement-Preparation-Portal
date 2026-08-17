const companies = [
  {
    id: 1,
    name: "Google",
    package: "20-60 LPA",
    location: "Bangalore, Hyderabad",
    eligibility: "7+ CGPA",
    skills: "DSA, System Design, Web Development",
    rounds: "OA, Technical 1, Technical 2, HR",
    founded: "1998",
founders: "Larry Page, Sergey Brin",
ceo: "Sundar Pichai",
headquarters: "Mountain View, California, USA",
employees: "180,000+",
revenue: "$307 Billion",
workCulture:
  "Innovation-focused culture with flexible work policies and excellent employee benefits.",
    description:
      "Google is one of the world's leading technology companies. Google is the world's largest search engine company. It was founded by Larry Page and Sergey Brin while they were PhD students at Stanford University.",
    website: "https://www.google.com"
  },

  {
    id: 2,
    name: "Microsoft",
    package: "15-50 LPA",
    location: "Hyderabad, Noida",
    eligibility: "7+ CGPA",
    skills: "DSA, OOPs, DBMS",
    rounds: "OA, Technical, HR",
    founded: "1975",
founders: "Bill Gates, Paul Allen",
ceo: "Satya Nadella",
headquarters: "Redmond, Washington, USA",
employees: "220,000+",
revenue: "$245 Billion",
workCulture:
  "Collaborative environment focused on innovation, AI and cloud computing.",
    description:
      "Microsoft develops software, cloud services and AI solutions. Microsoft was founded in 1975 by Bill Gates and Paul Allen. The company is headquartered in Redmond, Washington, USA. Microsoft is one of the world's largest software companies and is known for products like Windows, Microsoft Office, Azure Cloud, LinkedIn, GitHub, and Xbox. Under the leadership of CEO Satya Nadella, Microsoft has become a leader in cloud computing and artificial intelligence. It offers excellent career opportunities for software engineers and is considered one of the dream companies for CSE students.",
      
    website: "https://www.microsoft.com"
  },

  {
    id: 3,
    name: "Amazon",
    package: "12-45 LPA",
    location: "Bangalore, Hyderabad",
    eligibility: "6.5+ CGPA",
    skills: "DSA, OS, DBMS",
    rounds: "OA, Technical, HR",
    founded: "1994",
founders: "Jeff Bezos",
ceo: "Andy Jassy",
headquarters: "Seattle, Washington, USA",
employees: "1.5 Million+",
revenue: "$575 Billion",
workCulture:
  "Customer-obsession driven culture with strong focus on leadership principles.",
    description:
      "Amazon is a multinational technology and e-commerce company. Amazon was founded in 1994 by Jeff Bezos and is headquartered in Seattle, Washington, USA. Initially started as an online bookstore, Amazon has grown into one of the world's largest e-commerce and cloud computing companies. Amazon Web Services (AWS) is a global leader in cloud services. The company hires thousands of software engineers every year and focuses heavily on data structures, algorithms, and problem-solving skills during placements.",
    website: "https://www.amazon.com"
  },

  {
   id: 4,
   name: "Adobe",
   package: "15-40 LPA",
   location: "Noida, Bangalore",
   eligibility: "7+ CGPA",
   skills: "DSA, OOPs",
   rounds: "OA, Technical",
   founded: "1982",
founders: "John Warnock, Charles Geschke",
ceo: "Shantanu Narayen",
headquarters: "California, USA",
employees: "30,000+",
revenue: "$20 Billion",
workCulture:
  "Creative and innovative culture with excellent work-life balance.",
   description: "Adobe is known for creative software products. Adobe was founded in 1982 by John Warnock and Charles Geschke. The company is famous for creative software products such as Photoshop, Illustrator, Premiere Pro, Acrobat Reader, and Adobe Creative Cloud. Adobe provides a highly innovative work environment and is known for offering attractive salary packages and excellent work-life balance to software engineers.",
   website: "https://www.adobe.com"
},

{
  id: 5,
  name: "Oracle",
  package: "10-30 LPA",
  location: "Bangalore",
  eligibility: "6.5+ CGPA",
  skills: "Java, SQL, DSA",
  rounds: "OA, Technical, HR",
  founded: "1977",
founders: "Larry Ellison, Bob Miner, Ed Oates",
ceo: "Safra Catz",
headquarters: "Texas, USA",
employees: "160,000+",
revenue: "$53 Billion",
workCulture:
  "Enterprise-focused environment with strong opportunities in databases and cloud computing.",
  description: "Oracle develops database software and cloud systems. Oracle was founded in 1977 by Larry Ellison, Bob Miner, and Ed Oates. The company specializes in database management systems, enterprise software, and cloud solutions. Oracle Database is one of the most widely used database systems in the world. Oracle offers excellent opportunities for software developers, database engineers, and cloud professionals.",
  website: "https://www.oracle.com"
},

{
  id: 6,
  name: "IBM",
  package: "6-18 LPA",
  location: "Pune, Bangalore",
  eligibility: "6+ CGPA",
  skills: "Java, Cloud",
  rounds: "OA, Technical",
  founded: "1911",
founders: "Charles Ranlett Flint",
ceo: "Arvind Krishna",
headquarters: "New York, USA",
employees: "280,000+",
revenue: "$62 Billion",
workCulture:
  "Research-driven culture focused on innovation, AI and cloud technologies.",
  description: "IBM is a multinational technology company. IBM, founded in 1911, is one of the oldest and most respected technology companies in the world. The company works in cloud computing, artificial intelligence, cybersecurity, and consulting services. IBM's AI platform Watson is widely recognized. The company focuses on innovation, research, and providing opportunities for fresh graduates and experienced professionals.",
  website: "https://www.ibm.com"
},

{
  id: 7,
  name: "Infosys",
  package: "4-10 LPA",
  location: "India",
  eligibility: "60%",
  skills: "Programming Basics",
  rounds: "OA, HR",
  founded: "1981",
founders: "N. R. Narayana Murthy and team",
ceo: "Salil Parekh",
headquarters: "Bengaluru, India",
employees: "320,000+",
revenue: "$19 Billion",
workCulture:
  "Learning-focused environment with strong training and career development programs.",
  description: "Infosys is a global IT services company. Infosys was founded in 1981 by N. R. Narayana Murthy and six other engineers. It is one of India's leading IT services and consulting companies. Infosys serves clients in more than 50 countries and provides services in software development, cloud computing, cybersecurity, and digital transformation. It is one of the top recruiters for engineering graduates in India.",
  website: "https://www.infosys.com"
},

{
  id: 8,
  name: "TCS",
  package: "3.5-9 LPA",
  location: "India",
  eligibility: "60%",
  skills: "Programming, Aptitude",
  rounds: "OA, Interview",
  founded: "1968",
founders: "Tata Group",
ceo: "K Krithivasan",
headquarters: "Mumbai, India",
employees: "600,000+",
revenue: "$30 Billion",
workCulture:
  "Stable work environment with global opportunities and continuous learning.",
  description: "Tata Consultancy Services is India's largest IT company. Tata Consultancy Services (TCS) was founded in 1968 and is part of the Tata Group. TCS is India's largest IT services company and operates in over 45 countries. The company provides software development, consulting, cloud computing, and business solutions. TCS is known for its large-scale campus recruitment programs and career growth opportunities.",
  website: "https://www.tcs.com"
},

{
  id: 9,
  name: "Wipro",
  package: "3.5-8 LPA",
  location: "India",
  eligibility: "60%",
  skills: "Java, Python",
  rounds: "OA, HR",
  founded: "1945",
founders: "Mohamed Premji",
ceo: "Srinivas Pallia",
headquarters: "Bengaluru, India",
employees: "230,000+",
revenue: "$11 Billion",
workCulture:
  "Professional work culture focused on innovation and employee growth.",
  description: "Wipro provides IT consulting services. Wipro was founded in 1945 by Mohamed Premji and later transformed into a global IT company under Azim Premji's leadership. Wipro offers services in software development, cloud computing, artificial intelligence, cybersecurity, and business consulting. The company recruits engineering graduates regularly and provides extensive training programs.",
  website: "https://www.wipro.com"
},

{
  id: 10,
  name: "Accenture",
  package: "4-12 LPA",
  location: "India",
  eligibility: "60%",
  skills: "Coding, Communication",
  rounds: "OA, Technical",
  founded: "1989",
founders: "Arthur Andersen Consulting Division",
ceo: "Julie Sweet",
headquarters: "Dublin, Ireland",
employees: "750,000+",
revenue: "$64 Billion",
workCulture:
  "Diverse and inclusive workplace with excellent opportunities in consulting and technology.",
  description: "Accenture is a consulting and IT services company. Accenture is a global professional services company specializing in consulting, technology, operations, and digital transformation. Headquartered in Dublin, Ireland, Accenture serves clients across various industries worldwide. The company offers exciting opportunities in software engineering, cloud technologies, artificial intelligence, and data analytics.",
  website: "https://www.accenture.com"
},

{
  id: 11,
  name: "Capgemini",
  package: "4-8 LPA",
  location: "India",
  eligibility: "60%",
  skills: "Programming",
  rounds: "OA, HR",
  founded: "1967",
founders: "Serge Kampf",
ceo: "Aiman Ezzat",
headquarters: "Paris, France",
employees: "340,000+",
revenue: "$24 Billion",
workCulture:
  "Strong learning environment with focus on innovation, teamwork and career growth.",
  description: "Capgemini is a multinational IT company. Capgemini was founded in 1967 in France and has become one of the world's leading IT consulting and technology service companies. It provides services in cloud computing, software engineering, data analytics, and cybersecurity. Capgemini frequently hires engineering graduates and offers strong learning and career development opportunities.",
  website: "https://www.capgemini.com"
},

{
  id: 12,
  name: "Cognizant",
  package: "4-9 LPA",
  location: "India",
  eligibility: "60%",
  skills: "Java, SQL",
  rounds: "OA, HR",
  founded: "1994",
founders: "Kumar Mahadeva, Francisco D'Souza",
ceo: "Ravi Kumar S",
headquarters: "New Jersey, USA",
employees: "340,000+",
revenue: "$19 Billion",
workCulture:
  "Employee-friendly culture with opportunities in digital transformation and AI.",
  description: "Cognizant offers digital and IT services. Cognizant is a multinational IT services and consulting company founded in 1994. The company helps businesses modernize technology, reimagine processes, and transform digital experiences. Cognizant is known for its employee-friendly culture and strong focus on emerging technologies such as AI, cloud computing, and automation.",
  website: "https://www.cognizant.com"
},

{
  id: 13,
  name: "HCLTech",
  package: "4-10 LPA",
  location: "India",
  eligibility: "60%",
  skills: "Programming",
  rounds: "OA, Interview",
  founded: "1976",
founders: "Shiv Nadar",
ceo: "C Vijayakumar",
headquarters: "Noida, India",
employees: "220,000+",
revenue: "$13 Billion",
workCulture:
  "Innovation-driven culture with strong focus on employee development.",
  description: "HCLTech is a global technology company. HCLTech was founded in 1976 and is one of India's leading technology companies. The company provides services in software development, cloud computing, cybersecurity, engineering services, and digital transformation. HCLTech is recognized globally for innovation and offers excellent opportunities for software engineers.",
  website: "https://www.hcltech.com"
},

{
  id: 14,
  name: "Tech Mahindra",
  package: "3.5-8 LPA",
  location: "India",
  eligibility: "60%",
  skills: "Coding",
  rounds: "OA, HR",
  founded: "1986",
founders: "Anand Mahindra",
ceo: "Mohit Joshi",
headquarters: "Pune, India",
employees: "150,000+",
revenue: "$6 Billion",
workCulture:
  "Collaborative environment focused on digital transformation and emerging technologies.",
  description: "Tech Mahindra provides IT services worldwide. Tech Mahindra is a leading provider of digital transformation, consulting, and business re-engineering services. Founded in 1986, the company serves clients in telecommunications, healthcare, banking, and other industries. Tech Mahindra focuses on innovation and emerging technologies such as AI, IoT, blockchain, and cloud computing.",
  website: "https://www.techmahindra.com"
},

{
  id: 15,
  name: "Intel",
  package: "10-25 LPA",
  location: "Bangalore",
  eligibility: "7+ CGPA",
  skills: "C++, OS",
  rounds: "Technical, HR",
  founded: "1968",
founders: "Gordon Moore, Robert Noyce",
ceo: "Lip-Bu Tan",
headquarters: "California, USA",
employees: "120,000+",
revenue: "$54 Billion",
workCulture:
  "Research-oriented culture encouraging innovation and technical excellence.",
  description: "Intel develops processors and semiconductor technology. Intel was founded in 1968 by Gordon Moore and Robert Noyce. The company is one of the world's largest semiconductor manufacturers and is known for designing computer processors used in millions of devices. Intel offers exciting career opportunities in software development, hardware engineering, artificial intelligence, and chip design.",
  website: "https://www.intel.com"
},

{
  id: 16,
  name: "NVIDIA",
  package: "15-40 LPA",
  location: "Bangalore",
  eligibility: "7+ CGPA",
  skills: "C++, AI, ML",
  rounds: "Technical, HR",
  founded: "1993",
founders: "Jensen Huang, Chris Malachowsky, Curtis Priem",
ceo: "Jensen Huang",
headquarters: "California, USA",
employees: "30,000+",
revenue: "$60 Billion",
workCulture:
  "Fast-paced innovation culture focused on AI, GPUs and high-performance computing.",
  description: "NVIDIA is known for GPUs and AI technologies. NVIDIA was founded in 1993 by Jensen Huang, Chris Malachowsky, and Curtis Priem. The company is a global leader in graphics processing units (GPUs), artificial intelligence, and high-performance computing. NVIDIA plays a major role in AI development and is considered one of the most innovative technology companies in the world.",
  website: "https://www.nvidia.com"
},

{
  id: 17,
  name: "Cisco",
  package: "10-25 LPA",
  location: "Bangalore",
  eligibility: "7+ CGPA",
  skills: "Networking, DSA",
  rounds: "OA, Technical",
  founded: "1984",
founders: "Leonard Bosack, Sandy Lerner",
ceo: "Chuck Robbins",
headquarters: "California, USA",
employees: "90,000+",
revenue: "$57 Billion",
workCulture:
  "Inclusive workplace with emphasis on networking, cybersecurity and innovation.",
  description: "Cisco is a networking technology company. Cisco was founded in 1984 and is a global leader in networking, cybersecurity, and communication technologies. Cisco products are widely used across enterprises, educational institutions, and government organizations. The company offers excellent opportunities in networking, software engineering, cloud computing, and cybersecurity.",
  website: "https://www.cisco.com"
},

{
  id: 18,
  name: "Salesforce",
  package: "15-35 LPA",
  location: "Hyderabad",
  eligibility: "7+ CGPA",
  skills: "Java, Cloud",
  rounds: "Technical, HR",
  founded: "1999",
founders: "Marc Benioff",
ceo: "Marc Benioff",
headquarters: "California, USA",
employees: "75,000+",
revenue: "$35 Billion",
workCulture:
  "People-first culture with strong employee benefits and growth opportunities.",
  description: "Salesforce develops CRM software. Salesforce was founded in 1999 by Marc Benioff and is a leading cloud-based customer relationship management (CRM) company. Salesforce helps businesses manage customer interactions, sales, marketing, and analytics. The company is known for its strong employee culture and high-paying software engineering roles.",
  website: "https://www.salesforce.com"
},

{
  id: 19,
  name: "Paytm",
  package: "8-20 LPA",
  location: "Noida",
  eligibility: "6.5+ CGPA",
  skills: "Web Development",
  rounds: "OA, Technical",
  founded: "2010",
founders: "Vijay Shekhar Sharma",
ceo: "Vijay Shekhar Sharma",
headquarters: "Noida, India",
employees: "10,000+",
revenue: "$1 Billion+",
workCulture:
  "Startup-style culture focused on innovation, fintech and digital payments.",
  description: "Paytm is a leading fintech company. Paytm was founded in 2010 by Vijay Shekhar Sharma and is one of India's leading fintech companies. The company provides digital payment solutions, banking services, e-commerce, and financial products. Paytm offers opportunities in software engineering, fintech innovation, data analytics, and cybersecurity.",
  website: "https://paytm.com"
},

{
  id: 20,
  name: "Samsung",
  package: "10-30 LPA",
  location: "Noida, Bangalore",
  eligibility: "7+ CGPA",
  skills: "C++, DSA",
  rounds: "Technical, HR",
  founded: "1938",
founders: "Lee Byung-chul",
ceo: "JH Han",
headquarters: "Seoul, South Korea",
employees: "270,000+",
revenue: "$200 Billion+",
workCulture:
  "Global technology-driven culture with focus on research and development.",
  description: "Samsung develops electronics and software products. Samsung was founded in 1938 in South Korea and is one of the world's largest electronics and technology companies. Samsung develops smartphones, semiconductors, consumer electronics, and software solutions. The company invests heavily in research and development and provides excellent career opportunities for engineers and technology professionals.",
  website: "https://www.samsung.com"
}
];

export default companies;