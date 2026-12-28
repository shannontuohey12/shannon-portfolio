import { useState, useLayoutEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useParams
} from 'react-router-dom';
import canonGif from './assets/projects/canon/canongif.gif';
import canonInsider from './assets/projects/canon/canoninsider.png';
import inspoGif from './assets/projects/canon/inspo.gif';
import levelupGif from './assets/projects/canon/levelup.gif';
import oldBento from './assets/projects/canon/oldbento.png';
import oldCfy from './assets/projects/canon/oldcfy.png';
import oldLevelup from './assets/projects/canon/oldlevelup.png';
import rootedGif from './assets/projects/rooted/rooted.gif';
import rootedDash from './assets/projects/rooted/rooteddash.png';
import rootedFlow from './assets/projects/rooted/rootedflow.gif';
import rootedHeatmap from './assets/projects/rooted/rootedheatmap.png';
import rootedNewStudy from './assets/projects/rooted/rootednewstudy.png';

// Wayfarer
import wayfarerMainGif from './assets/projects/wayfarer/wayfarermain.gif';
import wayfarerMainImage from './assets/projects/wayfarer/wayfarermainimage.png';
import wayfarerDesktop from './assets/projects/wayfarer/wayfarerdesktop.png';
import wayfarerTablet from './assets/projects/wayfarer/wayfarertablet.png';
import wayfarerMobile from './assets/projects/wayfarer/wayfarermobile.png';
import noAutoLayout from './assets/projects/wayfarer/noautolayout.png';
import cardsBefore from './assets/projects/wayfarer/cardsbefore.png';
import cardsAfter from './assets/projects/wayfarer/cardsafter.png';
import beforePlane from './assets/projects/wayfarer/beforeplane.png';
import afterOptions from './assets/projects/wayfarer/afteroptions.png';

// BeePure Wellness
import bpwBeeLogo from './assets/projects/beepurewellness/bpwbeelogo.png';
import bpwBottles from './assets/projects/beepurewellness/bpwbottles.png';
import bpwMainImage from './assets/projects/beepurewellness/bpwmainimage.png';
import bpwSign from './assets/projects/beepurewellness/bpwsign.png';
import bpwSketch from './assets/projects/beepurewellness/bpwsketch.png';

// Fine art and other media
import birthdayArt from './assets/otherart/birthday.png';
import danceClassArt from './assets/otherart/danceclass.png';
import girlInDressArt from './assets/otherart/girlindress.png';
import grannyArt from './assets/otherart/granny.png';
import tellingSecretsArt from './assets/otherart/tellingsecrets.png';

import headshot from './assets/headshot.png';
import './App.css';
const projects = [
  {
    name: 'MyCanon Insider',
    slug: 'mycanon-insider',
    type: 'UX / Product Design',
    role: 'UX Design Intern',
    overview: 'A UX design project focused on improving the logged-in MyCanon Insider experience and making its content more useful and engaging for customers.',
    challenge: 'The experience needed to make personalized content easier to discover while giving customers clearer ways to explore product inspiration, learning resources, and featured content.',
    approach: 'I used Contentsquare to understand how people interacted with the experience, then worked in Figma to explore and refine interface improvements. I also contributed to an A/B test comparing design directions.',
    contributions: ['Reviewed user behavior and interaction patterns with Contentsquare.', 'Redesigned content areas including Featured, Level Up, and Inspiration.', 'Created interface concepts and prototypes in Figma.', 'Contributed to an A/B testing case study and design discussions.'],
    outcome: 'The work helped shape a more organized and engaging logged-in experience. Some concepts, including Spotlight, were paused while image usage rights were reviewed.',
    tools: 'Figma · Contentsquare · UX research · A/B testing',
    caseStudy: [
      {
        label: 'My role', title: 'Research, design, and implementation',
        paragraphs: [
          'During my internship at Canon USA, I worked on redesigning and improving MyCanon Insider, the personalized homepage users see after logging into the Canon website. The page is designed to give users a more tailored experience by surfacing relevant content, products, and resources based on their needs.',
          'As a Corporate IT, App Analysis & Digital Experience Intern, I was responsible for researching, designing, iterating, and supporting the implementation of improvements to the experience. I collaborated with colleagues in UX/UI, marketing, and development, presenting design concepts, incorporating feedback, and working through technical and business constraints.'
        ],
        bullets: ['UX/UI design', 'Research and competitive analysis', 'Presentations and design iterations', 'Development collaboration', 'A/B testing']
      },
      {
        label: '01 / Research', title: 'Starting with user behavior',
        paragraphs: [
          'I started by looking at how users were interacting with MyCanon Insider using Contentsquare, a user behavior analytics platform that helps visualize how people interact with a website. I reviewed metrics such as click rates, exposure rates, and the number of clicks on different page components to understand what was getting attention and what was not.',
          'Several components had relatively low engagement, which raised questions about whether users were finding the information useful or simply overlooking it. This gave me an opportunity to rethink how the page was organized and presented, with the goal of making important content easier to find, understand, and interact with.'
        ]
      },
      {
        label: '02 / Design process', title: 'Redesigning key sections',
        paragraphs: ['After completing competitive research, I developed redesigns for several areas of the MyCanon Insider page, focusing on making the experience more engaging, personalized, and interactive.'],
        subsections: [
          { title: 'Featured', paragraphs: ['I introduced lighter microanimations and a lightbox interaction to make the bento-style components feel more dynamic without distracting from the content. I also added subtle visual cues to encourage exploration. Across the page, I introduced a personalized greeting using the user’s name to create a more welcoming experience, along with a survey button at the top of the page so feedback was easier to access without scrolling to the bottom.'], images: [{ src: oldBento, alt: 'Original MyCanon Insider Featured section', caption: 'Before redesign' }, { src: canonGif, alt: 'Animated redesign of the MyCanon Insider Featured section', caption: 'My redesign' }] },
          { title: 'Level Up', paragraphs: ['I gave the Level Up section a cleaner, more modern visual style by reducing visual clutter and simplifying the presentation. I also introduced autoplay for the video content and made the entire card clickable rather than limiting interaction to the video itself, creating a more natural way for users to discover and engage with the content.'], images: [{ src: oldLevelup, alt: 'Original MyCanon Insider Level Up section', caption: 'Before redesign' }, { src: levelupGif, alt: 'Animated redesign of the Level Up section', caption: 'My redesign' }] },
          { title: 'Inspiration', paragraphs: ['For the Inspiration section, I explored a more dynamic accordion layout to organize article content while keeping the page from feeling overly long. I added stronger calls to action, including a more prominent “Learn More” button, and gave users a quick preview of each piece of content before deciding whether to explore it further.'], images: [{ src: oldCfy, alt: 'Original MyCanon Insider Inspiration section', caption: 'Before redesign' }, { src: inspoGif, alt: 'Animated redesign of the Inspiration section', caption: 'My redesign' }] }
        ]
      },
      {
        label: '03 / Collaboration', title: 'Pitching changes and working through constraints',
        paragraphs: [
          'Once my initial designs were in place, I presented and pitched the concepts to the marketing and development teams, explaining my design decisions and the reasoning behind each change. These conversations helped me gather feedback, identify potential barriers, and discuss how the designs could realistically be implemented.',
          'I then worked with developers to communicate my ideas, understand technical limitations, and make iterations where needed while maintaining the overall goals of the redesign.',
          'One example was the Spotlight section, which I had also redesigned. During review, the team identified limitations around image rights and how creator photography could be portrayed. We ultimately decided not to move forward with that redesign during my internship. Although the concept was not implemented, the experience showed me how UX decisions need to balance user needs with technical, legal, brand, and business constraints.'
        ]
      },
      {
        label: '04 / Deployment & testing', title: 'Putting the redesign to the test',
        paragraphs: [
          'After finalizing the designs, I worked with the development team to deploy three redesigned sections—Featured, Level Up, and Inspiration—to the live MyCanon Insider page. I was able to A/B test the redesigned experience for approximately three weeks, with users split 50/50 between the original experience and the redesigned version.',
          'This allowed us to compare how users interacted with each version under similar conditions and measure whether the design changes were having a meaningful impact. I monitored the results and gathered real-world data on user engagement. All three redesigned sections showed considerable increases compared with their previous designs and met the initial KPIs I established at the beginning of the project.'
        ]
      },
      {
        label: '05 / Takeaways', title: 'Design is a collaborative process',
        paragraphs: [
          'This project gave me the opportunity to experience the full UX process, from analyzing real user behavior to designing, presenting, implementing, and testing a solution on a live website. One of my biggest takeaways was learning that UX does not happen in isolation. Working with marketing and development showed me how technical, legal, and business considerations can influence a design and sometimes require you to rethink or remove a concept.',
          'I also learned the value of validating design decisions with real users. Seeing the redesigned sections perform better during the A/B test reinforced the importance of using data to support design decisions rather than relying solely on assumptions. I really enjoyed collaborating across teams and helping bring this project to life.'
        ]
      }
    ],
    description:
      'UX research and interface design for a more useful and engaging personalized customer experience.',
    year: '2026',
    style: 'canon',
    visual: 'mycanon'
  },
  {
    name: 'Rooted Insights',
    slug: 'rooted-insights',
    type: 'Product Design / Development',
    role: 'Full-stack developer & UX designer',
    overview: 'A full-stack usability testing platform that allows researchers to create studies, invite participants, track interactions on external websites, and analyze usability results through a centralized dashboard.',

    challenge: 'Usability testing can be expensive and difficult to coordinate. I wanted to create a more accessible platform that brings study creation, participant testing, interaction tracking, and analytics together in one place.',

    approach: 'I designed and developed an end-to-end testing application with a React and Vite frontend, Node.js and Express backend, and SQLite database. Researchers can create studies by entering a target website URL, defining tasks, and generating unique participant links. A backend proxy retrieves the target website, rewrites internal links, and injects a tracking script to collect participant interactions.',

    contributions: [
      'Designed the Rooted Insights brand identity, design system, and researcher dashboard in Figma and React.',
      'Developed authentication, study creation, task management, and participant link generation.',
      'Built a backend proxy that retrieves external websites, rewrites internal links, and injects the interaction tracking script.',
      'Implemented interaction tracking for page views, clicks, and scrolling.',
      'Connected the frontend and backend through REST API endpoints, using SQLite to store study and participant data.',
      'Developed analytics and feedback views to help researchers understand participant behavior and usability results.'
    ],

    outcome: 'A working full-stack usability testing prototype that supports the complete research process, from study creation and participant sessions to interaction tracking, analytics, and feedback.',

    tools: 'React · Vite · JavaScript · Node.js · Express · SQLite · REST API · Figma',

    description: 'A full-stack usability testing platform connecting study creation, participant tracking, and interaction analytics.',

    
caseStudy: [
  {
    label: 'Project overview',
    title: 'Making usability testing more accessible',
    paragraphs: [
      'Rooted Insights is a web application designed to help UX designers, researchers, and developers understand how people interact with websites. The platform allows researchers to create usability studies, share unique participant links, collect interaction data, and review results through an analytics dashboard.',
      'I developed Rooted Insights as my Computer Science capstone project, combining my interests in software development, UX design, and accessibility. My goal was to create a practical, low-cost alternative that makes it easier to conduct usability research.'
    ]
  },
  {
    label: '01 / Research questions',
    title: 'Understanding the usability testing process',
    paragraphs: [
      'I approached the project around three main questions: How can usability testing become easier and more accessible for researchers and participants? How can interactions on external websites be collected and tracked? And how can usability issues be identified through click, scroll, and page-view data?'
    ]
  },
  {
    label: '02 / Researcher workflow',
    title: 'Creating and managing usability studies',
    paragraphs: [
      'The process begins with the researcher, who can log in or create an account and set up a new usability study. Researchers enter a target website URL, provide a study title, and define tasks for participants to complete.',
      'Once the study is created, the platform generates a unique participant link that can be shared externally. This allows participants to access the study without needing their own researcher account.'
    ],
    images: [
        {
          src: rootedNewStudy,
          alt: 'Rooted Insights new study creation screen',
          caption: 'Creating a new usability study'
        }
      ]
  },
  {
    label: '03 / Participant experience',
    title: 'Tracking interactions on external websites',
    paragraphs: [
      'When a participant opens their unique study link, the application uses a backend proxy to retrieve the target website. The proxy modifies the website HTML by rewriting internal links and injecting a tracking script, allowing participant interactions to be captured as they navigate the site.',
      'Participants interact with the website while a task overlay guides them through the study activities. The platform records page views, clicks, and scrolling, sending interaction events to the backend through API requests. After completing the tasks, participants can submit feedback about their experience.'
    ]
  },
  {
    label: '04 / System architecture',
    title: 'Connecting the frontend, backend, and database',
    paragraphs: [
      'I built the frontend using React, Vite, JavaScript, and CSS, creating the researcher dashboard and participant-facing experience. The backend uses Node.js and Express to handle authentication, study management, participant requests, website proxying, and interaction data.',
      'A SQLite database stores researchers, studies, tasks, participant links, sessions, interaction events, and feedback. The frontend communicates with the backend through REST API endpoints using JSON, connecting each part of the testing workflow.'
    ],
    bullets: [
      'React and Vite for the frontend application.',
      'Node.js and Express for backend services and API routes.',
      'SQLite for persistent application and study data.',
      'A backend proxy for retrieving and modifying external website content.',
      'An injected tracking script for collecting participant interactions.',
      'REST API requests for sending and retrieving study data.'
    ], 

    images: [
      {
        src: rootedGif,
        alt: 'Rooted Insights system architecture and application workflow',
        caption: 'Connecting the researcher, participant, backend, and database'
      }
    ]
  },
  {
    label: '05 / Analytics dashboard',
    title: 'Turning participant activity into useful insights',
    paragraphs: [
      'After participants complete a study, researchers can review collected interaction data through the analytics dashboard. The goal is to make participant behavior easier to understand by bringing different types of results into one place.',
      'The dashboard is designed to display interaction data such as click heatmaps, scroll-depth analytics, interaction graphs, task results, and participant feedback summaries. These insights can help researchers identify usability issues and better understand where users may experience friction.'
    ], 

    images: [
      {
        src: rootedDash,
        alt: 'Rooted Insights researcher analytics dashboard',
        caption: 'Researcher dashboard'
      },
      {
        src: rootedHeatmap,
        alt: 'Rooted Insights participant interaction heatmap',
        caption: 'Visualizing participant interactions'
      }
    ]
  },
  {
    label: '06 / Design',
    title: 'Building a consistent visual identity',
    paragraphs: [
      'Alongside development, I designed the Rooted Insights brand identity, interface, and design system in Figma. I wanted the application to feel approachable and easy to navigate while maintaining a consistent visual language across the researcher dashboard and participant experience.',
      'I created reusable interface patterns and visual guidelines to establish consistency throughout the application, considering both the functionality of each screen and the overall user experience.'
    ]
  },
  {
    label: '07 / Outcome & reflection',
    title: 'Bringing the entire testing process together',
    paragraphs: [
      'Rooted Insights brought together the different stages of usability testing in one working full-stack prototype. Researchers can create studies, participants can complete tasks on external websites, and interaction data can be collected and reviewed through the dashboard.',
      'This project gave me hands-on experience working across the entire development process, from interface design and frontend development to backend architecture, database management, and interaction tracking. It also reinforced how much I enjoy combining software engineering with human-centered design to build tools that solve real problems.'
    ]
  }
],

    description:
      'A platform for creating usability studies and reviewing participant interactions and study results.',
    year: '2026',
    style: 'rooted',
    visual: 'rooted'
  },
  {
    name: 'Wayfarer',
    slug: 'wayfarer',
    type: 'UX / UI Design',
    role: 'UX / UI Designer',
    overview: 'A responsive travel website concept designed to help people discover destinations and plan their next trip.',
    challenge: 'The experience needed to make browsing destinations feel clear and inviting while keeping the main planning actions easy to find across screen sizes.',
    approach: 'I worked through the structure and visual direction of the site, then developed responsive layouts for desktop, tablet, and mobile. I focused on navigation, destination cards, calls to action, and form usability.',
    contributions: ['Created the visual direction and page structure.', 'Designed responsive desktop, tablet, and mobile layouts.', 'Developed navigation, destination cards, and calls to action.', 'Refined the interface through iterative design and accessibility considerations.'],
    outcome: 'The final concept presents a consistent travel discovery experience across device sizes, with a clear path from exploring destinations to taking the next planning step.',
    tools: 'Figma · UX research · Wireframing · Responsive UI design',
    caseStudy: [
      {
        label: 'Project overview', title: 'Creating a responsive travel website',
        paragraphs: ['This project was completed as part of Designlab’s UX Academy Foundations course. The brief was to create a responsive travel website called Wayfarer, including a navigation bar, calls to action, destination cards, and a form.']
      },
      {
        label: '01 / The process', title: 'Starting with structure',
        paragraphs: ['The process was broken into units and checkpoints, which gave me opportunities to research, design, and iterate throughout. I began with grayscale designs so I could focus on layout and hierarchy before making decisions about color and visual style.', 'When I started Designlab, I understood the basics of design and Figma, but there were many tools and concepts I was still learning. Auto Layout was one of my biggest challenges. In my first unit submission, I used it in some places but had not applied it consistently across the design. I had not used it in the navigation bar, for example, which I later learned would make the layout more balanced and responsive. I was also still developing my understanding of margins, padding, and alignment. Comparing the early design with the final version showed me how much thoughtful spacing can improve readability and cohesion.'],
        images: [
          {
            src: noAutoLayout,
            alt: 'Early Wayfarer design showing the original layout',
            caption: 'An earlier design iteration'
          }
        ]
      },
      {
        label: '02 / Iterations', title: 'Using feedback to improve the experience',
        paragraphs: ['Several elements changed through iteration, especially the destination card section and the placement of calls to action. In an earlier version, I placed the “Explore all” button above the cards. After feedback from my mentor, I moved it below the cards so users could first browse a few destinations and then choose to explore more.', 'I also changed the alignment of the cards. Centering the content made it harder to scan, while left alignment created a clearer reading pattern. Adding a white background and subtle shadow gave the cards more emphasis and helped communicate that they were interactive, so I made the “Explore” button on each card smaller.', 'The form was another area I reworked. My original idea asked users to identify with a playful travel personality, such as “Suitcase Starter.” The stacked options felt cluttered, and the airplane symbol did not clearly communicate what each choice meant. After mentor feedback, I simplified the question to ask how much the user had traveled in the past year, with the form then calculating a fun descriptor. This made the question easier to understand and less stressful to answer.']
        ,images: [
  {
    src: cardsBefore,
    alt: 'Original Wayfarer destination cards',
    caption: 'Original destination cards'
  },
  {
    src: cardsAfter,
    alt: 'Updated Wayfarer destination cards',
    caption: 'Updated destination cards'
  },
  {
    src: beforePlane,
    alt: 'Original Wayfarer travel personality form',
    caption: 'Original form concept'
  },
  {
    src: afterOptions,
    alt: 'Revised Wayfarer travel form options',
    caption: 'Simplified form'
  }
]
      },
      {
        label: '03 / Final designs', title: 'Designing across desktop, tablet, and mobile',
        paragraphs: ['After several rounds of iteration, I completed three responsive designs for desktop, tablet, and mobile. Starting with desktop helped me establish the overall structure, but adapting the experience to smaller screens pushed me to reconsider how users would navigate and interact with each element.']
      },
      {
        label: 'Desktop', title: 'Making use of the larger canvas',
        paragraphs: ['I began the process with the desktop design, which gave me room to establish the page structure and make sure all of the main elements were represented. As I moved to smaller screens, I found that some ideas developed for mobile could also make the desktop experience clearer.']
      , images: [
  {
    src: wayfarerMainImage,
    alt: 'Wayfarer main page design',
    caption: 'Main page design'
  },
  {
    src: wayfarerDesktop,
    alt: 'Wayfarer desktop layout',
    caption: 'Desktop'
  }
]},
      {
        label: 'Tablet', title: 'Making interactions easier to tap',
        paragraphs: ['The transition from desktop to tablet was relatively smooth and required only a few adjustments. I changed the calls to action so they spanned the width of their containers, making them easier to tap. I also considered touch-target size and kept buttons at least 48 pixels high.', 'I reconsidered the form layout as well. The radio buttons used in the desktop design did not translate as naturally to tablet, so I placed the options inside larger containers that users could select more easily.']
      , images: [
  {
    src: wayfarerTablet,
    alt: 'Wayfarer tablet layout',
    caption: 'Tablet'
  }
]},
      {
        label: 'Mobile', title: 'Reworking the layout for smaller screens',
        paragraphs: ['Mobile was the most challenging part of the process because the desktop layout needed more substantial changes to remain usable. I adjusted the calls to action to span the screen, making them easier to tap.', 'Three destination cards could not fit comfortably across a phone screen, so I explored different options and ultimately used horizontal scrolling to let users browse each card. I also removed the modal windows from the form. On a small screen, they would have been difficult to read and interact with, so I made the forms full-screen instead.']
      , images: [
  {
    src: wayfarerMobile,
    alt: 'Wayfarer mobile layout',
    caption: 'Mobile'
  }
]},
      {
        label: '04 / Reflection', title: 'What I learned',
        paragraphs: ['I really enjoyed this project. It strengthened my design skills and gave me the chance to take a deeper dive into Figma, responsive layouts, and the value of feedback. It also helped me understand how decisions made for one screen size can influence the experience across every other device. I’m excited to keep learning and building on what I practiced throughout this project.']
      }
    ],
    description:
      'A responsive travel website concept focused on destination discovery and straightforward trip planning.',
    year: '2025',
    style: 'wayfarer',
    visual: 'wayfarer'
  },
  {
    name: 'BeePure Wellness',
    slug: 'beepure-wellness',
    type: 'Brand Identity',
    role: 'Brand designer',
    overview: 'A commissioned visual identity for a wellness business, developed to give the brand a recognizable and approachable look.',
    challenge: 'The identity needed to communicate a natural, welcoming wellness brand while remaining simple and flexible enough to work across different applications.',
    approach: 'I explored visual references and moodboards, sketched logo directions, and refined the selected concept into a vector identity.',
    contributions: ['Researched visual references and developed moodboards.', 'Sketched and iterated on logo concepts.', 'Refined the selected direction into a vector logo.', 'Considered how the identity could translate to real-world client materials.'],
    outcome: 'The project resulted in a cohesive logo and visual direction that the business can use across its brand materials.',
    tools: 'Adobe Illustrator · Visual research · Sketching · Brand identity',
    caseStudy: [
      {
        label: 'Project overview', title: 'Creating a brand for a wellness business',
        paragraphs: ['BeePureWellness is a local business that provides holistic health services. As the business prepared to enter the market, the owner needed a logo that could represent its brand and communicate its values.']
      },
      {
        label: 'My perspective', title: 'A personal understanding of the business',
        paragraphs: ['As a previous employee of the owner, I had an insider perspective on the company’s mission. That understanding helped me approach the project with clarity and purpose. I wanted to create a visual identity that reflected the brand’s commitment to natural wellness, sustainability, and customer care while giving it a recognizable and approachable presence.']
      },
      {
        label: 'My role', title: 'Working directly with the client',
        paragraphs: ['As one of my first client projects, I approached the work with excitement, professionalism, and an open mind. I began by meeting with the client to understand the business’s values, the feeling they wanted the logo to convey, and any colors or visual ideas they already had in mind.']
      },
      {
        label: '01 / Research & inspiration', title: 'Finding the visual direction',
        paragraphs: ['I collected visual references and created several moodboards to explore ideas connected to the brand’s identity, including wellness, nature, and vitality. This helped establish a direction before moving into logo concepts.']
      },
      {
        label: '02 / Sketching & iteration', title: 'Exploring logo concepts',
        paragraphs: ['After discussing the direction with the client, I sketched several versions of the logo to share at our next review meeting. This gave us a range of options to discuss and helped narrow the design toward a direction that felt right for the business.'],
        images: [
          {
            src: bpwSketch,
            alt: 'Early BeePure Wellness logo sketches',
            caption: 'Exploring initial logo directions'
          }
        ]
      },
      {
        label: '03 / Final logo', title: 'Refining the selected design',
        paragraphs: ['The client was happy with the options I presented and selected a final direction. I refined the chosen logo as a vector so it would be scalable and versatile enough to use at different sizes and across different materials.'],
        images: [
          {
            src: bpwBeeLogo,
            alt: 'Final BeePure Wellness bee logo',
            caption: 'Final brand mark'
          }
        ]
      },
      {
        label: '04 / Outcome', title: 'Taking the identity into the real world',
        paragraphs: ['The final logo was used on the store banner, water bottles, the website, and promotional materials. Seeing the design applied in real-world settings was especially rewarding and reinforced my interest in helping businesses communicate through design.', 'The project also helped me build a strong relationship with the client and later led to an opportunity to join the BeePureWellness team as a manager.'],
        images: [
          {
            src: bpwSign,
            alt: 'BeePure Wellness branded store sign',
            caption: 'Store signage'
          },
          {
            src: bpwBottles,
            alt: 'BeePure Wellness branded water bottles',
            caption: 'Branded water bottles'
          }
        ]
      }
    ],
    description:
      'A commissioned brand identity developed through visual research, sketching, and logo design.',
    year: '2023',
    style: 'beepure',
    visual: 'beepure'
  }
];


function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ['Work', '/work'],
    ['About', '/about'],
    ['Art', '/art'],
  ];

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link
          to="/"
          className="wordmark"
          onClick={() => setMenuOpen(false)}
        >
          shannon<span>®</span>
        </Link>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          type="button"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? 'nav-active' : ''
              }
            >
              {label}
            </NavLink>
          ))}

          <NavLink
            to="/contact"
            end
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `nav-email ${isActive ? 'nav-active' : ''}`
            }
          >
            Contact ↗
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="footer-mark">shannon<span>®</span></Link>
      <p>© 2026 Shannon Tuohey</p>
      <div className="footer-socials">
        <a href="mailto:shannontuohey12@gmail.com">Email ↗</a>
        <a href="https://github.com/shannontuohey12" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/shannon-tuohey-67601a25a/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    </footer>
  );
}

function ProjectVisual({ project }) {
  const visuals = {
    mycanon: { src: canonGif, alt: 'MyCanon Insider redesign' },
    rooted: { src: rootedGif, alt: 'Rooted Insights usability testing platform' },
    wayfarer: { src: wayfarerMainGif, alt: 'Wayfarer travel website' },
    beepure: { src: bpwMainImage, alt: 'BeePure Wellness brand identity and visual direction' }
  };

  const visual = visuals[project.visual];

  return (
    <div className={`project-visual visual-${project.visual}`}>
      {visual ? (
        <img
          className="project-preview-gif"
          src={visual.src}
          alt={visual.alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
            display: 'block'
          }}
        />
      ) : (
        <div className="bee-mockup">
          <div className="bee-sunflower">✳</div>
          <div className="bee-name">bee pure</div>
          <div className="bee-subtitle">WELLNESS, NATURALLY</div>
        </div>
      )}

      <span className="visual-index">
        {String(projects.indexOf(project) + 1).padStart(2, '0')}
      </span>
    </div>
  );
}

function PageAccent({ variant }) {
  const common = {
    className: `page-accent page-accent-${variant}`,
    viewBox: '0 0 220 180',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': 'true',
    focusable: 'false'
  };

  if (variant === 'home') {
    return (
      <svg {...common}>
        <g className="accent-orbit">
          <ellipse cx="111" cy="88" rx="75" ry="31" transform="rotate(-28 111 88)" />
          <circle cx="42" cy="54" r="5" className="accent-fill" />
        </g>
        <g className="accent-spin" transform="translate(111 84)">
          <path d="M0 -35 C7 -12 12 -7 35 0 C12 7 7 12 0 35 C-7 12 -12 7 -35 0 C-12 -7 -7 -12 0 -35Z" className="accent-soft-fill" />
          <circle r="8" className="accent-fill" />
        </g>
        <circle cx="174" cy="43" r="8" />
        <path d="M176 119v17m-8.5-8.5h17" className="accent-cross" />
        <circle cx="58" cy="137" r="3" className="accent-fill" />
      </svg>
    );
  }

  if (variant === 'work') {
    return (
      <svg {...common}>
        <g className="accent-float">
          <rect x="48" y="31" width="112" height="91" rx="13" transform="rotate(-8 48 31)" className="accent-card-back" />
          <rect x="62" y="39" width="112" height="91" rx="13" transform="rotate(5 62 39)" className="accent-card-front" />
          <path d="M83 70h42m-42 13h65m-65 13h34" className="accent-lines" />
          <circle cx="151" cy="57" r="5" className="accent-fill" />
        </g>
        <path d="M39 43v16m-8-8h16M181 137v13m-6.5-6.5h13" className="accent-cross" />
        <circle cx="42" cy="125" r="4" className="accent-fill" />
      </svg>
    );
  }

  if (variant === 'about') {
    return (
      <svg {...common}>
        <g className="accent-bloom">
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse key={i} cx="110" cy="48" rx="13" ry="28" transform={`rotate(${i * 45} 110 91)`} className="accent-petal" />
          ))}
          <circle cx="110" cy="91" r="17" className="accent-center" />
        </g>
        <path d="M42 43v15m-7.5-7.5h15M176 124v14m-7-7h14" className="accent-cross" />
        <circle cx="52" cy="132" r="4" className="accent-fill" />
      </svg>
    );
  }

  if (variant === 'art') {
    return (
      <svg {...common}>
        <g className="accent-float">
          <path d="M58 112c17-30 34-48 54-53 18-5 34 4 47 24" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
          <path d="M78 126c13-10 27-13 42-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".45" />
          <circle cx="69" cy="61" r="9" className="accent-soft-fill" />
          <circle cx="158" cy="111" r="13" className="accent-soft-fill" />
          <circle cx="158" cy="111" r="4" className="accent-fill" />
        </g>
        <path d="M48 133v12m-6-6h12M174 43v14m-7-7h14" className="accent-cross" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <g className="accent-loop">
        <path d="M48 93c0-27 24-48 54-48 31 0 58 20 58 46 0 27-25 45-55 45-30 0-57-17-57-43Z" />
        <path d="M74 94c0-15 13-27 29-27 17 0 31 11 31 26 0 16-14 26-31 26-16 0-29-10-29-25Z" />
      </g>
      <circle cx="166" cy="51" r="7" className="accent-fill" />
      <path d="M39 131v15m-7.5-7.5h15M179 111v13m-6.5-6.5h13" className="accent-cross" />
    </svg>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className={`project-row ${index % 2 ? 'project-reverse' : ''}`}>
      <Link to={`/work/${project.slug}`} className="project-image-link" aria-label={`Explore ${project.name}`}>
        <ProjectVisual project={project} />
      </Link>
      <div className="project-description">
        <div className="project-heading-line">
          <span className="project-type">{project.type}</span>
          <span className="project-year">{project.year}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <Link to={`/work/${project.slug}`} className="arrow-link">View project <span>↗</span></Link>
      </div>
    </article>
  );
}

function Home() {
  return (
    <main>
      <section className="hero shell">
        <PageAccent variant="home" />
        <p className="hero-overline">UX Design · Development · Analytics </p>
        <h1>Hi, I’m Shannon.<br /><span>User-centered designer.</span></h1>
        <div className="hero-bottom">
          
<p>
  I'm a Computer Science student at SUNY New Paltz interested in UX,
  product design, and the intersection of technology and visual art.
  After completing a UX Design internship at Canon USA, I'm excited
  to keep exploring how research, design, and technology can come
  together to create better digital experiences. I'm also pursuing
  my MS in Business Analytics, with a concentration in Business
  Intelligence.
</p>

          <Link to="/work" className="round-link">View<br />my work <span>↘</span></Link>
        </div>
      </section>

      <section className="selected-work shell">
        <div className="section-heading">
          <h2>Selected work<span>.</span></h2>
          <Link to="/work" className="text-arrow">All projects ↗</Link>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="art-feature">
        <div className="art-feature-inner shell">
          <div>
            <p className="section-kicker">Outside of design and development</p>
            <h2>Fine art &<br /><em>other projects.</em></h2>
            <Link to="/art" className="light-link">View art and other work ↗</Link>
          </div>
          <div className="art-feature-shape" aria-hidden="true">
            <span>✳</span><i /><b />
          </div>
        </div>
      </section>
    </main>
  );
}

function Work() {
  return (
    <main className="inner-page shell">
      <section className="page-title">
        <PageAccent variant="work" />
        <p className="section-kicker">Projects</p>
        <h1>Selected<br /><em>projects.</em></h1>
        <p className="page-lede">Projects in UX design, research, software development, and branding.</p>
      </section>
      <div className="project-list work-project-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </main>
  );
}


function ProjectDetail({ project }) {
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="case-study-page shell">
      <Link to="/work" className="case-back-link">← All projects</Link>

      <section className="case-hero">
        <div className="case-hero-copy">
          <p className="section-kicker">{project.type} · {project.year}</p>
          <h1>{project.name}<span>.</span></h1>
          <p className="case-intro">{project.overview}</p>
          <div className="case-meta">
            <div><span>Role</span><strong>{project.role}</strong></div>
            <div><span>Focus</span><strong>{project.type}</strong></div>
          </div>
        </div>
        <div className="case-hero-visual">
          {project.slug === 'mycanon-insider' ? (
            <img
              className="case-hero-image"
              src={canonInsider}
              alt="MyCanon Insider homepage"
            />
          ) : project.slug === 'rooted-insights' ? (
            <img
              className="case-hero-image"
              src={rootedFlow}
              alt="Rooted Insights researcher and participant workflow"
            />
          ) : project.slug === 'wayfarer' ? (
            <img
              className="case-hero-image"
              src={wayfarerMainGif}
              alt="Wayfarer travel website overview"
            />
          ) : project.slug === 'beepure-wellness' ? (
            <img
              className="case-hero-image"
              src={bpwMainImage}
              alt="BeePure Wellness brand identity"
            />
          ) : (
            <ProjectVisual project={project} />
          )}
        </div>
      </section>

      {project.slug === 'mycanon-insider' && (
        <figure className="canon-overview-motion">
          <img src={canonGif} alt="Animated overview of the redesigned MyCanon Insider experience" />
          <figcaption>Exploring a more engaging, personalized MyCanon Insider experience.</figcaption>
        </figure>
      )}

      <div className="case-study-content">
        {project.caseStudy.map((section, index) => (
          <section className="case-section" key={`${project.slug}-${section.label}`}>
            <div className="case-section-label">{section.label}</div>
            <div className="case-section-content">
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="case-contribution-list">
                  {section.bullets.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {section.images && (
                <div className="case-image-gallery">
                  {section.images.map((image) => (
                    <figure className="case-image-item" key={image.caption}>
                      <div className="case-image-frame">
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                        />
                      </div>
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {section.subsections?.map((subsection) => (
                <div className="case-subsection" key={subsection.title}>
                  <h3>{subsection.title}</h3>
                  {subsection.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                  {subsection.images && (
                    <div className="canon-image-comparison">
                      {subsection.images.map((image) => (
                        <figure className="canon-image-item" key={image.caption}>
                          <div className="canon-image-frame">
                            <img src={image.src} alt={image.alt} loading="lazy" />
                          </div>
                          <figcaption>{image.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="case-tools-row">
          <span>Tools & methods</span>
          <strong>{project.tools}</strong>
        </section>
      </div>

      <nav className="case-project-nav" aria-label="Project navigation">
        <Link to={`/work/${previousProject.slug}`} className="case-project-nav-item">
          <span>← Previous project</span>
          <strong>{previousProject.name}</strong>
        </Link>
        <Link to={`/work/${nextProject.slug}`} className="case-project-nav-item next">
          <span>Next project →</span>
          <strong>{nextProject.name}</strong>
        </Link>
      </nav>
    </main>
  );
}

function ProjectRoute() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="inner-page shell">
        <section className="page-title">
          <h1>Project not found.</h1>
          <Link to="/work" className="text-arrow">Back to all projects ↗</Link>
        </section>
      </main>
    );
  }

  return <ProjectDetail project={project} />;
}

function About() {
  return (
    <main className="inner-page shell">
      <section className="page-title">
        <PageAccent variant="about" />
        <p className="section-kicker">About me</p>
        <h1>About<br /><em>me.</em></h1>
      </section>
      <section className="about-grid">
        <div
          className="about-art about-headshot"
          style={{
            minHeight: '480px',
            overflow: 'hidden',
            borderRadius: '18px',
            display: 'flex',
            alignItems: 'stretch',
            justifyContent: 'center',
            background: '#f1eee9'
          }}
        >
          <img
            src={headshot}
            alt="Portrait of Shannon Tuohey"
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              minHeight: '480px',
              objectFit: 'cover',
              objectPosition: 'center 35%'
            }}
          />
        </div>
        <div className="about-text">
          <h2>A bit about me</h2>
          
<p>
  I'm studying Computer Science at SUNY New Paltz, with minors in
  Digital Design and Fabrication and Art Studio. I recently completed
  a UX Design internship at Canon USA, where I worked on user
  research, interface design, usability testing, and improving
  digital experiences. I'm also pursuing my MS in Business Analytics
  with a concentration in Business Intelligence.
</p>

<p>
  I originally started out studying graphic design and art before
  switching to computer science. I've always enjoyed finding ways
  to bring creativity and technology together, especially through
  designing products that are intuitive, accessible, and enjoyable
  to use.
</p>

<p>
  I'm interested in the full design process, from research and
  brainstorming to prototyping and development. Outside of tech,
  I enjoy painting, illustration, and experimenting with different
  creative mediums. I'm currently looking for a Summer 2027
  internship where I can continue learning, contribute to meaningful
  projects, and grow my experience across UX, product design, and
  technology.
</p>

          <a className="text-arrow" href="https://drive.google.com/file/d/1ALjkdGBkDeCD0fBCaoN7wpwBKbuYgq2b/view?usp=sharing" target="_blank" rel="noreferrer">View my resume ↗</a>
        </div>
      </section>
      <section className="about-interests">
        <h2>Areas of interest</h2>
        <p>Human-centered design · UX research · Creative coding · Accessibility · Fine art · AI · Prototyping</p>
      </section>
    </main>
  );
}

function Art() {
  const artworks = [
    {
      title: 'Girl in Dress',
      year: '2024',
      medium: 'Charcoal on Paper',
      image: girlInDressArt,
      alt: 'Charcoal drawing titled Girl in Dress'
    },
    {
      title: 'Telling Secrets',
      year: '2023',
      medium: 'Acrylic on Canvas',
      image: tellingSecretsArt,
      alt: 'Acrylic painting titled Telling Secrets'
    },
    {
      title: 'Granny',
      year: '2023',
      medium: 'Acrylic and Thread on Canvas',
      image: grannyArt,
      alt: 'Mixed-media acrylic and thread painting titled Granny'
    },
    {
      title: 'Birthday',
      year: '2024',
      medium: 'Acrylic on Paper',
      image: birthdayArt,
      alt: 'Acrylic painting titled Birthday'
    },
    {
      title: 'The Dance Class',
      year: '',
      medium: 'Acrylic on Paper',
      image: danceClassArt,
      alt: 'Acrylic painting titled The Dance Class'
    }
  ];

  return (
    <main className="inner-page shell">
      <section className="page-title">
        <PageAccent variant="art" />
        <p className="section-kicker">Art and other media</p>
        <h1>Fine art &<br /><em>other media.</em></h1>
      </section>

      <section className="fine-art-intro" style={{ maxWidth: '760px', margin: '0 0 3.5rem' }}>
        <p className="section-kicker">Fine art</p>
        <p style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.3rem)', lineHeight: 1.7, margin: 0 }}>
          For as long as I can remember, I have been creating. My background in fine art informs my creative process through a strong sense of composition, color, and visual storytelling. Working across multiple mediums taught me how to communicate ideas emotionally and intentionally, skills I continue to apply in my design work.
        </p>
      </section>

      <style>{`
        .fine-art-gallery {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          gap: clamp(2rem, 4vw, 4rem) clamp(1rem, 2vw, 2rem);
          align-items: start;
        }
        .fine-art-card {
          min-width: 0;
          margin: 0;
        }
        .fine-art-card:nth-child(1) { grid-column: span 7; }
        .fine-art-card:nth-child(2) { grid-column: span 5; margin-top: 5rem; }
        .fine-art-card:nth-child(3) { grid-column: 2 / span 4; margin-top: -1rem; }
        .fine-art-card:nth-child(4) { grid-column: 7 / span 3; margin-top: 4rem; }
        .fine-art-card:nth-child(5) { grid-column: 10 / span 3; margin-top: 1rem; }
        .fine-art-image-wrap {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: clamp(.65rem, 1.5vw, 1.25rem);
          background: #f3f0eb;
          border-radius: 3px;
          box-sizing: border-box;
          transition: background .25s ease, transform .35s ease;
        }
        .fine-art-card:nth-child(1) .fine-art-image-wrap { aspect-ratio: 1.34 / 1; }
        .fine-art-card:nth-child(2) .fine-art-image-wrap { aspect-ratio: .94 / 1; }
        .fine-art-card:nth-child(3) .fine-art-image-wrap { aspect-ratio: .78 / 1; }
        .fine-art-card:nth-child(4) .fine-art-image-wrap { aspect-ratio: .78 / 1; }
        .fine-art-card:nth-child(5) .fine-art-image-wrap { aspect-ratio: .94 / 1; }
        .fine-art-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          display: block;
          transition: transform .45s cubic-bezier(.2,.7,.2,1);
        }
        .fine-art-card:hover .fine-art-image-wrap { background: #eeebe5; }
        .fine-art-card:hover .fine-art-image-wrap img { transform: scale(1.025); }
        .fine-art-card figcaption { padding-top: .9rem; }
        .fine-art-caption-top {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
        }
        .fine-art-caption-top strong { font-size: 1.05rem; font-weight: 600; }
        .fine-art-caption-top span { opacity: .6; white-space: nowrap; font-size: .9rem; }
        .fine-art-card figcaption p { margin: .3rem 0 0; opacity: .65; font-size: .92rem; }
        @media (max-width: 760px) {
          .fine-art-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.25rem 1rem; }
          .fine-art-card:nth-child(1) { grid-column: 1 / -1; }
          .fine-art-card:nth-child(2) { grid-column: 2; margin-top: 0; }
          .fine-art-card:nth-child(3) { grid-column: 1; margin: 0; }
          .fine-art-card:nth-child(4) { grid-column: 1; margin: 0; }
          .fine-art-card:nth-child(5) { grid-column: 2; margin: 0; }
          .fine-art-card:nth-child(n) .fine-art-image-wrap { aspect-ratio: .88 / 1; }
          .fine-art-card:nth-child(1) .fine-art-image-wrap { aspect-ratio: 1.25 / 1; }
        }
        @media (max-width: 440px) {
          .fine-art-gallery { grid-template-columns: 1fr; gap: 2rem; }
          .fine-art-card:nth-child(n) { grid-column: 1; margin: 0; }
          .fine-art-card:nth-child(n) .fine-art-image-wrap { aspect-ratio: 1 / 1.08; }
          .fine-art-card:nth-child(1) .fine-art-image-wrap { aspect-ratio: 1.2 / 1; }
        }
      `}</style>

      <section className="fine-art-gallery" aria-label="Fine art portfolio">
        {artworks.map((artwork, index) => (
          <figure className="fine-art-card" key={artwork.title}>
            <div className="fine-art-image-wrap">
              <img src={artwork.image} alt={artwork.alt} loading="lazy" />
            </div>
            <figcaption>
              <div className="fine-art-caption-top">
                <strong>{artwork.title}</strong>
                {artwork.year && <span>{artwork.year}</span>}
              </div>
              <p>{artwork.medium}</p>
            </figcaption>
          </figure>
        ))}
      </section>

      <p className="gallery-note" style={{ marginTop: '3rem' }}>More work coming soon.</p>
    </main>
  );
}

function Contact() {
  return (
    <main className="contact-page shell">
      <PageAccent variant="contact" />
      <p className="section-kicker">Contact</p>
      <h1>Get in<br /><em>touch.</em></h1>
      <p>For questions, opportunities, or collaborations, feel free to reach out. I would love to connect and learn about any opportunities. </p>
      <a className="contact-email" href="mailto:shannontuohey12@gmail.com">shannontuohey12@gmail.com ↗</a>
      <div className="contact-socials">
        <a href="https://github.com/shannontuohey12" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/shannon-tuohey-67601a25a/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    </main>
  );
}

function Portfolio() {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <>
      <Header key={location.pathname} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<ProjectRoute />} />
        <Route path="/about" element={<About />} />
        <Route path="/art" element={<Art />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename="/shannon-portfolio">
      <Portfolio />
    </BrowserRouter>
  );
}
