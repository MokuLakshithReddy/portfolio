export type LabStatus = 'Exploring' | 'Prototype' | 'Testing' | 'Paused' | 'Completed'

export interface LabExperiment {
  slug: string
  number: string
  title: string
  domain: string
  status: LabStatus
  shortDescription: string
  overview: string
  hypothesis: string
  currentProgress: string[]
  architectureFocus: string[]
  constraints: string[]
  nextSteps: string[]
  tags: string[]
  visualKind: 'nightsight' | 'robotics' | 'vision' | 'physical-ai'
}

export const labExperiments: LabExperiment[] = [
  {
    slug: 'nightsight',
    number: '01',
    title: 'NightSight',
    domain: 'OPTICS & HARDWARE',
    status: 'Exploring',
    shortDescription:
      'Smart visor exploration focused on improving visibility and spatial awareness in difficult low-light conditions.',
    overview:
      'NightSight is an early-stage hardware and assistive-optics exploration investigating how lightweight sensor pipelines and low-latency display feedback can aid visibility in dark or glare-heavy environments.',
    hypothesis:
      'Combining low-light optical sensing with restrained, high-contrast edge enhancement can improve obstacle readability without overwhelming the wearer’s natural field of view.',
    currentProgress: [
      'Exploring visor ergonomics, power envelopes, and optical mounting constraints.',
      'Evaluating low-light camera sensors and contrast-enhancement approaches suitable for compact edge compute.',
      'Documenting safety and eye-comfort boundaries before committing to a wearable enclosure build.',
    ],
    architectureFocus: [
      'Low-Light Camera Sensor',
      'Edge Contrast Pipeline',
      'Micro-Display Optics',
      'Battery & Thermal Budget',
    ],
    constraints: [
      'Strictly in early exploration — no finished wearable hardware unit or field-tested consumer prototype exists yet.',
      'Latency, brightness adaptation, and weight distribution remain open physical design challenges.',
    ],
    nextSteps: [
      'Benchmark compact low-light sensor modules on a stationary test rig before wearable integration.',
      'Measure end-to-end glass-to-glass frame latency under dim indoor lighting.',
    ],
    tags: ['Hardware Exploration', 'Low-Light Optics', 'Edge Vision', 'Embedded Compute'],
    visualKind: 'nightsight',
  },
  {
    slug: 'robotics',
    number: '02',
    title: 'Robotics',
    domain: 'MECHATRONICS & CONTROL',
    status: 'Prototype',
    shortDescription:
      'Mobile-controlled robot experiments involving chassis hardware, distance sensors, motor drivers, and real-time movement.',
    overview:
      'Hands-on robotics experiments focused on bridging software commands with physical actuation — building mobile-controlled robot platforms that read sensor feedback and execute deterministic movement.',
    hypothesis:
      'Building reliable low-level motor control, telemetry feedback, and clean wireless command protocols from scratch develops the systems intuition needed before layering autonomy on top.',
    currentProgress: [
      'Assembled mobile-controlled chassis prototypes integrating motor controllers, microcontrollers, and wireless command links.',
      'Tested bidirectional command dispatch from mobile control interfaces to physical wheel actuation.',
      'Experimented with basic sensor integration for proximity awareness and safer motion stops.',
    ],
    architectureFocus: [
      'Mobile Control Client',
      'Wireless Command Link',
      'Microcontroller & Motor Driver',
      'Sensor Telemetry Loop',
    ],
    constraints: [
      'Current experiments focus on controlled bench and indoor floor testing rather than rugged outdoor autonomy.',
      'Battery voltage sag and mechanical friction require ongoing calibration across surfaces.',
    ],
    nextSteps: [
      'Add closed-loop wheel encoder feedback for consistent velocity and turning accuracy.',
      'Integrate structured telemetry logging to inspect command latency and sensor readings.',
    ],
    tags: ['Microcontrollers', 'Motor Control', 'Mobile Telemetry', 'Sensor Integration'],
    visualKind: 'robotics',
  },
  {
    slug: 'smart-object-detection',
    number: '03',
    title: 'Smart Object Detection',
    domain: 'COMPUTER VISION & ACTUATION',
    status: 'Testing',
    shortDescription:
      'Real-time computer vision detection experiments connected to physical-world triggers and live counting feedback.',
    overview:
      'Investigating how real-time object detection models behave outside static image datasets — pairing webcam and camera feeds with live inference and physical or interactive event responses.',
    hypothesis:
      'Real-time vision systems are only useful in physical environments when detection confidence, frame rate, and false-trigger hysteresis are tuned together.',
    currentProgress: [
      'Built and tested browser-based live object detection using TensorFlow.js COCO-SSD (HeadCount prototype) to evaluate real-time webcam tracking.',
      'Tested multi-frame confidence filtering to reduce flicker in bounding boxes and counts under changing indoor lighting.',
      'Exploring lightweight vision pipelines capable of triggering physical outputs or hardware alerts.',
    ],
    architectureFocus: [
      'Live Camera Stream',
      'Frame Preprocessing',
      'Object Detection Inference',
      'Hysteresis & Physical Trigger',
    ],
    constraints: [
      'Pretrained general-purpose models degrade under severe occlusion, low light, or non-standard camera angles.',
      'Browser-based inference is convenient for prototyping but constrained compared to dedicated edge accelerators.',
    ],
    nextSteps: [
      'Evaluate quantized edge vision models on embedded hardware for lower-latency physical triggers.',
      'Log structured failure frames to quantify detection drift across lighting conditions.',
    ],
    tags: ['Computer Vision', 'TensorFlow.js', 'COCO-SSD', 'Real-Time Inference'],
    visualKind: 'vision',
  },
  {
    slug: 'physical-ai',
    number: '04',
    title: 'Physical AI',
    domain: 'SIMULATION & EMBODIED SYSTEMS',
    status: 'Exploring',
    shortDescription:
      'Simulation-first exploration of embodied agents, sensorimotor feedback loops, and sim-to-real transfer foundations.',
    overview:
      'Exploring how AI models move from text and screen environments into physical decision loops — studying robotics simulation, kinematics, spatial perception, and control policies.',
    hypothesis:
      'Simulating control loops and failure modes before touching physical actuators dramatically accelerates iteration while protecting hardware from unsafe commands.',
    currentProgress: [
      'Studying physics simulation workflows, coordinate frames, and bounded action spaces for robotic agents.',
      'Connecting lessons from software execution sandboxes (bounded tools & verification) to physical safety constraints.',
      'Mapping how vision inputs and structured state representations can inform deterministic motion primitives.',
    ],
    architectureFocus: [
      'Physics Environment',
      'State & Sensor Observation',
      'Bounded Action Policy',
      'Safety Envelope Check',
    ],
    constraints: [
      'Early research and simulation exploration — not yet deployed on an autonomous physical robot.',
      'Sim-to-real dynamics (friction, sensor noise, actuator lag) require careful physical validation.',
    ],
    nextSteps: [
      'Build a reproducible simulation testbed linking simple vision observations to bounded navigation goals.',
      'Connect simulated control tests with the physical Robotics chassis prototype.',
    ],
    tags: ['Robotics Simulation', 'Embodied AI', 'Control Loops', 'Safety Envelopes'],
    visualKind: 'physical-ai',
  },
]
