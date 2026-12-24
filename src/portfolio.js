export const profile = {
  name: 'Rameshwar Naikwade',
  initials: 'RN',
  role: 'Software Developer',
  study: 'Computer Engineering Student',
  location: 'Pune, Maharashtra, India',
  availability: 'Open to work',
  opportunities: 'Software development roles and internships',
  summary: 'I’m a final-year Computer Engineering student building full-stack web apps and AI tools. My projects help campus volunteers track repairs, let readers ask questions about PDFs, and estimate how much electricity a rooftop could generate.',
  background: 'I work with JavaScript, Python, C++, React.js, Node.js and SQL, with a focus on REST APIs, databases and retrieval-augmented generation (RAG).',
  languages: ['English', 'Marathi', 'Hindi'],
  education: {
    degree: 'B.Tech in Computer Engineering',
    university: 'Dr. Babasaheb Ambedkar Technological University, Lonere',
    start: 2023,
    end: 2027,
    cgpa: '7.9 / 10',
  },
  social: {
    LinkedIn: 'https://www.linkedin.com/in/rameshwar-naikwade-96a504343/',
    GitHub: 'https://github.com/shieild',
    LeetCode: 'https://leetcode.com/u/rameshwar_123/',
  },
  resume: 'Rameshwar-Naikwade-Resume.pdf',
}

export const projects = [
  {
    name: 'Campus Help Desk',
    image: 'campus',
    description: 'A ticketing app for reporting campus equipment issues. Volunteers can claim, track and resolve requests by location.',
    detail: 'I used atomic SQL updates to prevent two volunteers from claiming the same ticket, and AI coding agents to help with planning, implementation and testing.',
    stack: ['JavaScript', 'SQL', 'REST APIs', 'Vercel'],
    demo: 'https://cmul8-campus-helpdesk-livid.vercel.app/',
  },
  {
    name: 'EDITH',
    subtitle: 'AI-Powered PDF Chatbot',
    image: 'edith',
    description: 'A document assistant that answers questions using passages from uploaded PDFs. It uses retrieval-augmented generation to ground each answer in the source text.',
    detail: 'I rebuilt EDITH with OpenAI Codex, connecting a Streamlit chat interface to PDF text extraction, chunking, embeddings and context retrieval.',
    stack: ['Python', 'Streamlit', 'RAG', 'LLM Integration', 'OpenAI Codex'],
    demo: 'https://edith2.streamlit.app/',
    source: 'https://github.com/shieild/EDITH',
  },
  {
    name: 'SolarSmart AI',
    image: 'solar',
    status: 'In development',
    description: 'A rooftop solar recommendation tool that uses building footprints and local solar data to estimate capacity, annual electricity generation and savings.',
    detail: 'I integrated PVGIS and OpenStreetMap and added estimates for installation costs, payback time and carbon emissions avoided.',
    stack: ['React.js', 'Python', 'FastAPI', 'PVGIS', 'OpenStreetMap'],
  },
]

export const skills = {
  Programming: ['C', 'C++', 'Python', 'JavaScript'],
  Frontend: ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Streamlit'],
  Backend: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
  Databases: ['MongoDB', 'SQL'],
  'AI and LLMs': ['RAG', 'LLM Integration', 'Embeddings', 'Context Retrieval'],
  'Developer tools': ['Git', 'GitHub', 'VS Code', 'Postman', 'OpenAI Codex'],
  Deployment: ['Vercel', 'Streamlit Community Cloud'],
  'Core concepts': ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
}

export const achievements = [
  {
    title: 'CMUL8 Forward Deployed Engineer assignment',
    text: 'Completed the practical development assignment by building and deploying Campus Help Desk.',
  },
  {
    title: 'University basketball',
    text: 'Represented the university basketball team in zonal-level matches.',
  },
]
