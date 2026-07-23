import Trainer from './trainer';

// Mock data representing the list of trainers
const TrainersMock = [
  new Trainer(
    1,
    'Alice Johnson',
    'alice.johnson@cognizant.com',
    '9876543210',
    'React',
    'React, JavaScript, HTML, CSS'
  ),
  new Trainer(
    2,
    'Bob Smith',
    'bob.smith@cognizant.com',
    '9876543211',
    'Java',
    'Java, Spring Boot, Microservices'
  ),
  new Trainer(
    3,
    'Carol White',
    'carol.white@cognizant.com',
    '9876543212',
    'Angular',
    'Angular, TypeScript, RxJS'
  ),
  new Trainer(
    4,
    'David Brown',
    'david.brown@cognizant.com',
    '9876543213',
    'Python',
    'Python, Django, Flask, Data Science'
  ),
  new Trainer(
    5,
    'Eva Martinez',
    'eva.martinez@cognizant.com',
    '9876543214',
    'DevOps',
    'Docker, Kubernetes, Jenkins, CI/CD'
  ),
];

export default TrainersMock;
