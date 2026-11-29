// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Robotics and neural engineering research projects at UC Berkeley, Yonsei University, and KIST.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching-amp-service",
          title: "teaching &amp; service",
          description: "Graduate Student Instructor (GSI) roles, mentoring, professional service, and community outreach.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-our-tnsre-paper-on-supernumerary-dorsal-grasping-for-people-with-c5-c7-spinal-cord-injury-was-selected-as-an-ieee-embs-featured-article-and-covered-by-berkeley-engineering",
          title: 'Our TNSRE paper on supernumerary dorsal grasping for people with C5–C7 spinal cord...',
          description: "",
          section: "News",},{id: "news-our-paper-enhanced-haptic-search-with-the-smart-suction-cup-using-reverse-flow-with-gia-jeong-and-hannah-stuart-was-accepted-to-iros-2026-see-the-smart-suction-cup-project",
          title: 'Our paper “Enhanced Haptic Search with the Smart Suction Cup using Reverse Flow”...',
          description: "",
          section: "News",},{id: "news-appointed-as-an-associate-editor-for-ieee-icra-2027-manipulation-and-grasping-2",
          title: 'Appointed as an Associate Editor for IEEE ICRA 2027 (Manipulation and Grasping 2)....',
          description: "",
          section: "News",},{id: "news-attended-the-2026-nsf-frr-robotics-annual-meeting-in-pittsburgh-pa-sep-25-26-as-an-aspiring-pi-with-nsf-travel-support",
          title: 'Attended the 2026 NSF FRR Robotics Annual Meeting in Pittsburgh, PA (Sep 25–26)...',
          description: "",
          section: "News",},{id: "news-attended-iros-2026-in-pittsburgh-pa-sep-27-oct-1-where-we-presented-our-work-on-haptic-search-with-a-multi-chamber-suction-cup-using-reverse-flow",
          title: 'Attended IROS 2026 in Pittsburgh, PA (Sep 27 – Oct 1), where we...',
          description: "",
          section: "News",},{id: "news-demonstrated-the-suction-umi-and-the-berkeley-quad-hand-for-visitors-at-robotics-beyond-the-lab-uc-berkeley-college-of-engineering-s-homecoming-weekend-photos-on-instagram",
          title: 'Demonstrated the Suction UMI and the Berkeley QUAD Hand for visitors at “Robotics...',
          description: "",
          section: "News",},{id: "news-attended-the-2026-bay-area-robotics-symposium-bars",
          title: 'Attended the 2026 Bay Area Robotics Symposium (BARS).',
          description: "",
          section: "News",},{id: "news-our-paper-stow-able-passive-supernumerary-dorsal-grasping-with-andrew-mcpherson-derrick-ma-and-hannah-stuart-was-accepted-to-assistive-technology-see-the-dorsal-grasper-project",
          title: 'Our paper “Stow-able Passive Supernumerary Dorsal Grasping” (with Andrew McPherson, Derrick Ma, and...',
          description: "",
          section: "News",},{id: "news-gave-a-talk-at-the-robotics-seminar-illinois-uiuc",
          title: 'Gave a talk at the Robotics Seminar @ Illinois (UIUC).',
          description: "",
          section: "News",},{id: "news-our-iros-2026-paper-enhanced-haptic-search-with-the-smart-suction-cup-using-reverse-flow-led-by-gia-jeong-is-now-available-on-ieee-xplore-it-is-my-first-paper-as-corresponding-author",
          title: 'Our IROS 2026 paper, “Enhanced Haptic Search with the Smart Suction Cup using...',
          description: "",
          section: "News",},{id: "projects-3d-neuronal-culture-on-3d-graphene",
          title: '3D Neuronal Culture on 3D Graphene',
          description: "Three-dimensional neuronal culture on three-dimensional graphene scaffolds. Yonsei University and KIST.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3d-neuronal-culture/";
            },},{id: "projects-acoustic-tactile-sensing",
          title: 'Acoustic Tactile Sensing',
          description: "Acoustic tactile sensing for robotic manipulation and interaction. UC Berkeley.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/acoustic-tactile-sensing/";
            },},{id: "projects-brain-machine-interface",
          title: 'Brain–Machine Interface',
          description: "Minimally invasive ECoG and brain–machine interface research. Yonsei University and KIST.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/brain-machine-interface/";
            },},{id: "projects-dorsal-grasper",
          title: 'Dorsal Grasper',
          description: "Wearable supernumerary grasping for people with C5–C7 spinal cord injury. UC Berkeley, Embodied Dexterity Group.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dorsal-grasper/";
            },},{id: "projects-smart-suction-cup",
          title: 'Smart Suction Cup',
          description: "Multi-chamber suction end effector with internal airflow sensing and haptic search for robust industrial grasping. UC Berkeley, Embodied Dexterity Group.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/smart-suction-cup/";
            },},{id: "projects-ultrasound-neuromodulation",
          title: 'Ultrasound Neuromodulation',
          description: "Ultrasound-based neuromodulation. Yonsei University and KIST.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ultrasound-neuromodulation/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_Jungpyo.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%75%6E%67%70%79%6F%6C%65%65@%62%65%72%6B%65%6C%65%79.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Jungpyo-L", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jungpyo-lee-18b96bb7", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Y-o1GEQAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
