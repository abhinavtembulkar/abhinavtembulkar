// ALL YOUR CONTENT LIVES HERE. See CONTENT-GUIDE.md for a field-by-field guide.
// Files in public/media/example.webp are referenced as './media/example.webp'.
// Leave optional URLs/media as '' to hide them. Do not use '#'.
export const profile = {
  name: 'Abhinav Tembulkar',
  firstName: 'Abhinav',
  lastName: 'Tembulkar',
  monogram: 'at.',
  specialty: 'Robotics & computer vision',
  headline: ['From pixels', 'to robot motion.'],
  subtitle: 'Perception. Code. Real robots.',
  intro: 'I build vision systems for robots, from real-time pose tracking on mobile robots to gesture-guided handovers with robotic arms.',
  about: 'I’m a Computer Science and Engineering master’s graduate from the University at Buffalo. I enjoy the practical work between a vision model and a moving robot: calibrating cameras, aligning coordinate frames, integrating software, and understanding what happens when tracking fails.',
  availability: 'Interested in robotics software, perception, and computer vision opportunities.',
  educationLine: 'MS CSE · University at Buffalo',
  email: 'abhinavtembulkar@gmail.com',
  phone: '+1 7165338650',
  github: 'https://github.com/abhinavtembulkar',
  roboticsGithub: 'https://github.com/CoderAdonis313',
  linkedin: 'https://www.linkedin.com/in/abhinav-tembulkar-12b665150/',
  resume: './resume.pdf',

  coverPhoto: './media/wafflebot-assembly.webp',
  coverVideo: '', // './media/cover.mp4' — optional muted looping MP4
  coverAlt: 'Abhinav assembling a TurtleBot Waffle at his lab workbench',
  coverCaption: 'Assembling a Wafflebot3',
  portrait: '', // './media/portrait.webp' — optional Design 2 / About photo
  portraitAlt: 'Abhinav Tembulkar',
};

const fourRobotDemo = {
  clipTitle: 'Four-robot navigation with language instructions',
  video: './media/four-robot-run.mp4',
  photo: './media/four-robot-run.webp',
};

// Array order is the order on the page. Add only results you have verified.
export const projects = [
  {
    id: 'megapose',
    category: 'Perception',
    status: 'Featured project',
    title: 'Real-time 6-DoF Tracking of Novel Objects with MegaPose',
    description: 'With a CAD model and a camera view of a new object, pretrained MegaPose can estimate its 3D position and orientation without object-specific training. I adapted it for real-time tracking, recovery after tracking loss, and pose streaming to ROS 2.',
    contribution: 'I implemented tracking and recovery logic, connected camera input, and streamed pose estimates into ROS 2. MegaPose provides the underlying pose-estimation model.',
    details: [
      'Initialize pose estimation from the CAD model and the object’s location in the RGB image.',
      'Propagate prior-frame estimates and recover when tracking is lost.',
      'Integrate camera calibration, coordinate transforms, and pose feedback with robot software.',
    ],
    results: [], // Example structure: ['Measured result, conditions, and evidence.']
    tags: ['MegaPose', 'ROS 2', 'OpenCV', 'Camera calibration'],
    illustration: 'pose',
    mediaLabel: 'MegaPose real-time 6-DoF pose tracking demo',
    file: 'megapose',
    cardImage: {
      src: './media/megapose-live-tracking.webp',
      alt: 'Overhead view of four robots with colored tracking overlays in the lab arena',
    },
    cardVideo: './media/megapose-realtime-tracking.mp4',
    trackingDemoVideo: './media/megapose-realtime-tracking.mp4',
    code: 'https://github.com/CoderAdonis313/megapose6d/tree/dev',
    codeLabel: 'MegaPose fork on GitHub',
    relatedWork: [{ label: 'Original MegaPose paper', url: 'https://proceedings.mlr.press/v205/labbe23a.html' }],
    editingNote: 'Add hardware, camera resolution, measured timing, tracking recovery, and a recorded run. Separate model inference speed from end-to-end frame rate. Support the 15 FPS résumé claim with your own measurement before adding it here.',
  },
  {
    id: 'camera-calibration',
    category: 'Perception',
    status: 'Lab tool',
    title: 'Camera calibration with ChArUco',
    description: 'I use a ChArUco board to estimate camera intrinsics and lens distortion. The clip shows the detected corners as I tilt the board in front of the camera.',
    contribution: 'I built tools to capture calibration images, extract frames from video, and record undistorted footage for robotics experiments.',
    details: [
      'Capture the board from different positions and angles.',
      'Use detected corners to estimate camera intrinsics and distortion.',
      'Apply the calibration to undistort live camera frames.',
    ],
    results: [],
    tags: ['ChArUco', 'OpenCV', 'Camera intrinsics'],
    illustration: 'pose',
    mediaLabel: 'Detected corners on a ChArUco calibration board held in front of the lab camera',
    caption: 'Camera calibration · Detected corners follow the board as I change its angle.',
    videoLabel: 'Watch calibration',
    clipTitle: 'Detecting corners on a ChArUco board',
    file: 'charuco-calibration',
    photo: './media/charuco-calibration.webp',
    video: './media/charuco-calibration.mp4',
    code: 'https://github.com/CoderAdonis313/cam_calibrate',
    relatedWork: [],
    editingNote: 'Add camera details and measured reprojection error when available.',
  },
  {
    id: 'stereo-vo',
    category: 'Perception',
    status: 'Dataset demo',
    title: 'Stereo Visual Odometry on KITTI',
    description: 'I built a Python pipeline that estimates a vehicle’s 3D trajectory from a pair of calibrated cameras. The KITTI demo shows where the estimated path drifts from ground truth.',
    contribution: 'I implemented stereo depth estimation, frame-to-frame motion estimation, and trajectory reconstruction. I also built a tool to project both trajectories back onto the original camera footage.',
    details: [
      'Calculate depth from the disparity between the left and right images.',
      'Match features between consecutive left-camera frames and use PnP with RANSAC to estimate rotation and translation.',
      'Accumulate the motion estimates into a 3D trajectory and save one pose per frame for comparison with KITTI ground truth.',
    ],
    results: [],
    tags: ['Python', 'OpenCV', 'Stereo vision', 'KITTI'],
    illustration: 'terrain',
    mediaLabel: 'KITTI road footage with the estimated trajectory in orange and ground truth in green',
    caption: 'The estimated trajectory is orange. KITTI ground truth is green.',
    videoLabel: 'Watch trajectory overlay',
    clipTitle: 'Stereo visual odometry trajectory overlay on KITTI',
    file: 'stereo-vo',
    photo: './media/stereo-vo-overlay.webp',
    video: './media/stereo-vo-overlay.mp4',
    code: 'https://github.com/CoderAdonis313/stereoVO',
    relatedWork: [],
  },
  {
    id: 'handover',
    category: 'Manipulation',
    status: 'Team project',
    title: 'Vision-guided human–robot handover',
    description: 'Our team built a cup-handover demo with an xArm6. I developed the hand and gesture perception modules and used camera-to-world transforms to connect them to the arm’s handover logic.',
    contribution: 'I built MediaPipe/Viam perception modules for hand tracking and gestures, and integrated their outputs with the team’s handover system.',
    details: [
      'Expose hand position, handedness, and gesture information through custom Viam Vision modules.',
      'Use camera-to-world transforms to connect perception with arm behavior.',
      'Integrate bounded motion and gripper actions as software precautions in the team demo.',
    ],
    results: [],
    tags: ['xArm6', 'MediaPipe', 'Viam', 'Coordinate transforms'],
    illustration: 'arm',
    mediaLabel: 'The xArm6 at the Viam hackathon workbench with a participant beside the arm',
    clipTitle: 'Viam hackathon · xArm6 handover demo',
    caption: 'Viam hackathon · Our team’s tabletop xArm6 demonstration.',
    videoLabel: 'Watch hackathon demo',
    file: 'xarm-handover',
    cardImage: {
      src: './media/viam-cup-handover.webp',
      alt: 'The xArm6 holding a white cup above a participant’s outstretched hand.',
    },
    photo: './media/viam-hackathon-arm.webp',
    video: './media/viam-hackathon-arm.mp4',
    demoUrl: '',
    code: 'https://github.com/N-Raghav/Gesture-Controlled-Cup-Handover',
    relatedWork: [],
    editingNote: 'Add the team members, your exact modules, and one successful handover clip. Distinguish your perception/integration contribution from the team’s complete robot system.',
  },
  {
    id: 'qwen',
    category: 'Autonomy',
    status: 'In development',
    title: 'Language-guided multi-robot navigation',
    description: 'I’m building a ROS 2 system that turns an instruction into waypoint goals for TurtleBots. Qwen sees the arena image and the robots’ Vicon poses. A separate controller follows the proposed waypoints after I review and release the plan.',
    contribution: 'In qwen_controller, I connect the camera, pose snapshots, and model client to waypoint execution in ROS 2 Jazzy.',
    details: [
      'The client checks robot names, coordinates, and arena bounds before storing a proposed plan.',
      'Each robot follows its own waypoint sequence using pose feedback. Stale tracking stops the controller.',
      'Obstacle avoidance and inter-robot collision checking remain open work.',
    ],
    results: [],
    tags: ['Qwen', 'ROS 2', 'Python', 'TurtleBot3'],
    illustration: 'arena',
    mediaLabel: 'Six camera views of the physical TurtleBot arena',
    caption: 'Lab footage · Six views of the arena used for multi-robot work.',
    videoLabel: 'Watch arena footage',
    clipTitle: 'Six camera views of the TurtleBot arena',
    file: 'qwen-turtlebot',
    cardImage: {
      src: './media/multi-robot-navigation.webp',
      alt: 'Four color-marked robots gathered around a white rectangular obstacle in the lab arena.',
    },
    cardVideo: fourRobotDemo.video,
    cardVideoLabel: fourRobotDemo.clipTitle,
    photo: './media/six-arena-views.webp',
    video: './media/six-arena-views.mp4',
    demoUrl: '',
    code: 'https://github.com/CoderAdonis313/qwen_controller',
    relatedWork: [],
    editingNote: 'Add a recording that pairs an instruction with its executed path.',
  },
  {
    id: 'vertiencoder',
    category: 'Robot learning',
    status: 'Reproduction / study',
    title: 'VertiEncoder for High-Speed Off-Road Navigation',
    description: 'I reproduced parts of VertiEncoder to study how a self-supervised model learns off-road vehicle dynamics in BeamNG. The field photos and videos below show the physical rover on snow.',
    contribution: 'I studied and reproduced parts of the VertiEncoder workflow, exploring learned dynamics and behavior cloning with simulation data.',
    details: [
      'Work with simulation data for off-road robot dynamics.',
      'Explore forward/inverse dynamics and behavior-cloning tasks.',
      'Compare reproduced behavior with the original work, keeping experimental conditions explicit.',
    ],
    results: [],
    tags: ['PyTorch', 'Transformers', 'Behavior cloning', 'BeamNG'],
    illustration: 'terrain',
    mediaLabel: 'An off-road rover following tire tracks in deep snow',
    caption: 'Outdoor field footage · The rover drives through snow between existing tire tracks.',
    videoLabel: 'Watch snow run',
    clipTitle: 'Off-road rover following snow tracks',
    file: 'vertiencoder',
    cardImage: {
      src: './media/vertiencoder-rover-cover.webp',
      alt: 'Side view of the four-wheeled rover on patchy snow, with tire tracks in the foreground.',
    },
    photo: './media/offroad-snow-tracks.webp',
    video: './media/offroad-tracks.mp4',
    fieldPhotos: [
      { photo: './media/offroad-rover.webp', label: 'Front view of the rover and its tires on packed snow.' },
      { photo: './media/offroad-snow-turn.webp', label: 'The rover beside curved tire tracks in the snow.' },
      { photo: './media/offroad-patchy-snow.webp', label: 'The rover on patchy snow with exposed ground between its tracks.' },
      { photo: './media/offroad-laptop.webp', label: 'The field laptop beside the snow-covered test area.' },
    ],
    demoUrl: '',
    code: 'https://github.com/abhinavtembulkar/VertiEncoder/tree/work',
    relatedWork: [], // [{ label: 'Original paper', url: 'https://...' }]
    editingNote: 'Specify the experiments you actually ran and link the original paper/code. Add only your own plots and verified comparisons. Recheck the percentage results in the résumé before publishing them.',
  },
];

export const thesis = {
  status: 'Graduate research',
  title: 'Robot Perception Pipeline for 6-DoF Pose Estimation',
  sectionLink: '#thesis-defense',
  description: 'I studied how the shape of a visual marker affects a robot’s estimate of its position and orientation, especially when the camera sees it at an angle or part of it is hidden.',
  url: 'https://www.proquest.com/docview/3385814679',
  linkLabel: 'Read the thesis on ProQuest',
  experimentPhotos: [
    {
      src: './media/thesis/marker-and-apriltag.webp',
      width: 672,
      height: 378,
      alt: 'TurtleBot carrying a branching 3D marker and a flat AprilTag, with colored pose axes overlaid',
      caption: 'A 3D marker and an AprilTag mounted on the same TurtleBot.',
    },
    {
      src: './media/thesis/three-marker-shapes.webp',
      width: 1276,
      height: 304,
      alt: 'Three views of a TurtleBot carrying red arrow, flower, and pointer markers',
      caption: 'Three marker shapes tested on a TurtleBot · Arrow, flower, and pointer.',
    },
  ],
  experimentVideos: [
    { src: './media/thesis/simulated-marker.mp4', title: '3D marker on Crazyflie drone in simulation' },
    { src: './media/thesis/physical-pose-tracking.mp4', title: 'Pose tracking on physical hardware' },
    { src: './media/thesis/turtlebot-2d-sampled-sequence.mp4', title: '3D marker silhouette on TurtleBot3 in simulation' },
  ],
};

export const research = [
  {
    status: 'Ongoing',
    title: 'Cooperative signal-source localization',
    description: 'How should a team of TurtleBots search for a source when each robot can only sample signal strength where it stands? I’m integrating the physical testbed for Bayes-Swarm and preparing comparable trials. My reconstructions repository includes the ROS 2 recording tools I use to capture runs for later analysis.',
    repository: { name: 'reconstructions', url: 'https://github.com/CoderAdonis313/reconstructions' },
    photo: './media/arena-setup.webp',
    clipTitle: 'Setting up the multi-robot testbed',
    video: './media/arena-setup.mp4',
    mediaLabel: 'Abhi placing TurtleBots at different positions in the laboratory arena',
    caption: 'Testbed preparation · Placing the robots before a run.',
    url: '',
    editingNote: 'Add the public research question, your role, collaborators, and validated outcomes when ready. RA-L is a target, not a publication claim.',
  },
  thesis,
];

export const assemblyClip = {
  clipTitle: 'Assembling the TurtleBot Waffle',
  video: './media/wafflebot-workbench.mp4',
  photo: './media/wafflebot-workbench.webp',
};

export const videoDemos = [
  fourRobotDemo,
  ...projects,
  ...research,
  assemblyClip,
].filter(clip => clip?.video);

export const skills = [
  { title: 'Perception & vision', items: ['OpenCV', '6-DoF pose estimation', 'Camera calibration', 'RGB-D / point clouds', 'ZED / RealSense SDK'] },
  { title: 'Robotics & integration', items: ['ROS 2 / tf2', 'RViz / rosbag2', 'URDF', 'Viam SDK', 'Coordinate transforms'] },
  { title: 'Learning & models', items: ['PyTorch / CUDA', 'MediaPipe', 'Behavior cloning', 'MegaPose integration', 'Vision-language models'] },
  { title: 'Languages & software', items: ['Python / C++ / Bash', 'NumPy / Pandas', 'Linux / Git', 'Docker', 'REST APIs'] },
  { title: 'Hardware & testing', items: ['TurtleBot3', 'xArm6', 'Vicon', 'Camera setup', 'Experiment logging'] },
  { title: 'Simulation & tools', items: ['Gazebo', 'Blender', 'MATLAB', 'BeamNG', '3D printing'] },
];

export const education = [
  { dates: '2024 — 2026', degree: 'M.S. Computer Science & Engineering', school: 'University at Buffalo' },
  { dates: '2017 — 2021', degree: 'B.Tech. Computer Science & Engineering', school: 'University School of Information, Communication and Technology' },
];

export const experience = [
  {
    company: 'Insurance Samadhan', role: 'Full-stack Developer', dates: 'Sep 2022 — Jul 2024',
    description: 'Built REST API and chatbot integrations with Node.js and worked on API debugging and MongoDB-backed services.',
  },
  {
    company: 'Hudle', role: 'Full-stack Developer', dates: 'Nov 2021 — Jul 2022',
    description: 'Worked on recurring game scheduling and backend services using NestJS, MySQL, Cron, and AWS Lambda.',
  },
];

// This section stays hidden until at least one photo is added.
export const gallery = [
  { title: 'Lab & camera setup', photo: '', alt: 'Camera and robot experiment setup', file: 'lab-setup' },
  { title: 'The handover team', photo: '', alt: 'The team with the xArm6 handover setup', file: 'team-handover' },
  { title: 'TurtleBot hardware', photo: '', alt: 'TurtleBot and sensor integration', file: 'turtlebot-hardware' },
];
