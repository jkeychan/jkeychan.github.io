import type { Link, Publication } from "@/types";

export const publications: Publication[] = [
  {
    imageSrc: "/static/media/vimeo-illusion-of-coverage.jpg",
    title: "Interview Spotlight: Jeff Bollinger on the Illusion of Coverage",
    description:
      "Interview published by Spectrum Security on the persistent uncertainty haunting modern SecOps. Covers why massive investments in tooling still leave teams unable to answer whether they're actually protected, how AI-driven attack velocity has broken traditional detection workflows, and why automated context is the path forward.",
    linkHref: "https://vimeo.com/1185239756",
    videoId: "1185239756",
    videoPlatform: "vimeo",
    thumbnailUrl:
      "https://i.vimeocdn.com/video/2148608828-b288cd0e963d8439fb431e96718f86646140140ca84abd084063ae2e328141f6-d_640x360?region=us",
    uploadDate: "2026-04-21T13:24:04Z",
    publisher: {
      name: "Spectrum Security",
      url: "https://www.spectrum.security/",
    },
  },
  {
    imageSrc: "/static/media/moonbase.498c0f55cde35211bd65.png",
    title:
      "(Re)building Threat Detection and Incident Response at LinkedIn",
    description:
      "This blog discusses how LinkedIn rebuilt its security operations platform and teams, scaled to protect nearly 20,000 employees and more than 875 million members, and our approach and strategy to achieve this objective.",
    linkHref:
      "https://engineering.linkedin.com/blog/2022/-re-building-threat-detection-and-incident-response-at-linkedin",
    llms: {
      section: "Featured articles and blog posts",
      summary: "LinkedIn Engineering, 2022; how LinkedIn rebuilt its security operations platform to protect ~20,000 employees and 875M+ members",
    },
    publisher: {
      name: "LinkedIn Engineering",
      url: "https://engineering.linkedin.com/",
    },
  },
  {
    imageSrc:
      "/static/media/cover-blue-edition.0781c7b04869f677781b.png",
    title: "Crafting the Infosec Playbook",
    description:
      "Co-authored this O'Reilly book on building an incident response program and creating the process, philosophy, and architecture for implementing an information security monitoring program. The book was also translated into Japanese.",
    linkHref: "https://www.infosecplaybook.com/",
    llms: {
      section: "Books",
      summary: "co-authored O'Reilly book on building incident response programs and the process, philosophy, and architecture for security monitoring; ISBN 978-1491949405; translated into Japanese",
    },
    imageFit: "contain",
    isbn: "978-1491949405",
    publisher: {
      name: "O'Reilly Media",
      url: "https://www.oreilly.com/",
    },
  },
  {
    imageSrc: "/static/media/broken-disk.5b8ebec8d7f8f022e876.png",
    title: "Disk Image Deception",
    description:
      "Cisco blog post highlighting our encounter with a malspam campaign that misused the .IMG file extension and lessons learned.",
    linkHref:
      "https://blogs.cisco.com/security/disk-image-deception-incident-response",
    llms: {
      section: "Featured articles and blog posts",
      summary: "Cisco Talos/Security blog on a malspam campaign that misused the .IMG file extension",
    },
    publisher: {
      name: "Cisco Systems, Inc.",
      url: "https://www.cisco.com/",
    },
  },
  {
    imageSrc: "/static/media/kill-chain.0ddaf11be14699561ffc.png",
    title: "The Right Data at the Right Time",
    description:
      "Presented at the SANS SIEM Summit on defining the right observability for security monitoring and how to apply the data collection principles to delivering security monitoring.",
    linkHref:
      "https://www.sans.org/presentations/the-right-data-at-the-right-time/",
    waybackUrl:
      "https://web.archive.org/web/20240725011935/https://www.sans.org/presentations/the-right-data-at-the-right-time/",
    llms: {
      section: "Conference talks and presentations",
      summary: "SANS SIEM Summit & Training, Chicago IL, 2019; observability principles for security monitoring",
    },
    eventData: {
      startDate: "2019-10-07",
      endDate: "2019-10-07",
      locationName: "SANS SIEM Summit & Training 2019",
      locationAddress: "Chicago, IL, USA",
      organizerName: "SANS Institute",
      organizerUrl: "https://www.sans.org/",
    },
  },
  {
    imageSrc: "/static/media/locks.33137b9b7fc27a57f175.png",
    title: "Cognitive Bias in Incident Response",
    description:
      "Blog on pitfalls of overconfidence in cybersecurity incident response, highlighting the Dunning–Kruger effect and emphasizing robust methodology.",
    linkHref:
      "https://blogs.cisco.com/security/cognitive-bias-in-incident-response",
    llms: {
      section: "Featured articles and blog posts",
      summary: "Cisco blog co-authored with Gavin Reid on the Dunning–Kruger effect and methodology rigor in IR",
    },
    publisher: {
      name: "Cisco Systems, Inc.",
      url: "https://www.cisco.com/",
    },
  },
  {
    imageSrc: "/static/media/schiltron.d0ca5c27d5b5cfee981e.png",
    title: "CSIRT Schiltron: Training, Techniques, and Talent",
    description:
      "Presentation on enabling readiness and improving capabilities with evolving threat profiles and new skillsets for incident response teams.",
    linkHref:
      "https://www.jeff-bollinger.com/static/media/first-2019-csirt-schiltron.pdf",
    llms: {
      section: "Conference talks and presentations",
      summary: "FIRST Annual Conference, Edinburgh, 2019; readiness and skills evolution for IR teams",
    },
    imageFit: "contain",
    eventData: {
      startDate: "2019-06-16",
      endDate: "2019-06-21",
      locationName: "FIRST Annual Conference 2019",
      locationAddress: "Edinburgh, Scotland, UK",
      organizerName:
        "FIRST (Forum of Incident Response and Security Teams)",
      organizerUrl: "https://www.first.org/",
    },
  },
  {
    imageSrc: "/static/media/hacker.a0a5977e419ef5ecbc86.png",
    title:
      "How Computer Incident Response teams use CTI to keep up with the miscreants",
    description:
      "Presentation at LACNIC 29 in Panama on applying cyber threat intelligence to incident response and detection engineering playbooks.",
    linkHref:
      "https://www.first.org/events/symposium/panama2018/program#pHow-Computer-Incident-Response-teams-use-Cyber-Threat-Intelligence-CTI-to-ensure-they-keep-up-with-the-miscreants",
    llms: {
      section: "Conference talks and presentations",
      title: "How CIRTs use Cyber Threat Intelligence to keep up with the miscreants",
      summary: "FIRST / LACNIC 29, Panama City, 2018",
    },
    eventData: {
      startDate: "2018-04-30",
      endDate: "2018-05-04",
      locationName: "FIRST / LACNIC 29",
      locationAddress: "Panama City, Panama",
      organizerName:
        "FIRST (Forum of Incident Response and Security Teams)",
      organizerUrl: "https://www.first.org/",
    },
  },
  {
    imageSrc: "/static/media/interop.5e03f76b3da18aa7a93e.png",
    title: "Incident Detection and Response",
    description:
      "InterOp Japan presentation on building a world class security team and demonstrating approaches with web filtering and intrusion detection.",
    linkHref: "https://archive.interop.jp/2017/en/about/",
    llms: {
      section: "Conference talks and presentations",
      summary: "Interop Tokyo 2017; building a world-class security team with web filtering and IDS",
    },
    eventData: {
      startDate: "2017-06-07",
      endDate: "2017-06-09",
      locationName: "Interop Tokyo 2017",
      locationAddress: "Makuhari Messe, Chiba, Japan",
      organizerName: "Interop Tokyo",
      organizerUrl: "https://www.interop.jp/",
    },
  },
  {
    imageSrc: "/static/media/bonzi.7015abbedc1e2d5d322f.png",
    title: 'Ad-Weary Or, "What Could Possibly Go Wrong?"',
    description:
      "Presentation at Security B-Sides Asheville and LACNIC/LACNOG 26 on ad-ware threats in enterprise networks and mitigation lessons.",
    linkHref: "https://www.youtube.com/watch?v=zfIAifhRMto",
    llms: {
      section: "Conference talks and presentations",
      title: 'Ad-Weary, "What Could Possibly Go Wrong?"',
      summary: "Security B-Sides Asheville and LACNIC/LACNOG 26; adware threats in enterprise networks",
    },
    videoId: "zfIAifhRMto",
    thumbnailUrl:
      "https://img.youtube.com/vi/zfIAifhRMto/hqdefault.jpg",
    uploadDate: "2018-06-13T06:39:12-07:00",
  },
  {
    imageSrc: "/static/media/ams.31a98a26e35e896408d3.png",
    title: "FIRST Technical Colloquium Amsterdam",
    description:
      "Annual FIRST Technical Colloquium in Amsterdam producing hundreds of talks on incident handling, threat intelligence, malware analysis, and more.",
    linkHref:
      "https://www.first.org/events/colloquia/amsterdam2022/program#pFIRST-TC-Amsterdam-2020-Day-1",
    llms: {
      section: "Conference talks and presentations",
      summary: "2022 program participation",
    },
    eventData: {
      startDate: "2022-11-14",
      endDate: "2022-11-15",
      locationName: "FIRST Technical Colloquium Amsterdam 2022",
      locationAddress: "Amsterdam, Netherlands",
      organizerName:
        "FIRST (Forum of Incident Response and Security Teams)",
      organizerUrl: "https://www.first.org/",
    },
  },
  {
    imageSrc: "/static/media/web.621276f7226ea1a23b18.png",
    title: "The State of Web Security: Attack and Response",
    description:
      "Cisco Live presentations covering web-based attacks and protections through HTTP/S inspection and web-based logging and monitoring.",
    linkHref:
      "https://www.alcatron.net/Cisco%20Live%202013%20Melbourne/Cisco%20Live%20Content/Security/BRKSEC-2010%20%20The%20State%20of%20Web%20Security%20-%20Attack%20and%20Response.pdf",
    llms: {
      section: "Conference talks and presentations",
      summary: "Cisco Live Melbourne, 2013; HTTP/S inspection, web logging, and monitoring",
    },
    eventData: {
      startDate: "2013-03-05",
      endDate: "2013-03-08",
      locationName: "Cisco Live Melbourne 2013",
      locationAddress:
        "Melbourne Convention and Exhibition Centre, Melbourne, Australia",
      organizerName: "Cisco",
      organizerUrl: "https://www.ciscolive.com/",
    },
  },
  {
    imageSrc: "/static/media/cloud.e6bacd0aae8c329e0edd.png",
    title:
      "Cloud Security Observability for Detection and Response (Podcast)",
    description:
      "Discussed enterprise scale security observability for incident response and threat detection on the Google Cloud Security Podcast.",
    linkHref:
      "https://cloud.withgoogle.com/cloudsecurity/podcast/ep96-cloud-security-observability-for-detection-and-response/",
    llms: {
      section: "Podcasts and video",
      title: "Cloud Security Observability for Detection and Response",
      summary: "Google Cloud Security Podcast",
    },
    publisher: {
      name: "Google Cloud",
      url: "https://cloud.withgoogle.com/",
    },
  },
  {
    imageSrc:
      "/static/media/international-women-in-engineering-day.jpeg",
    title: "International Women in Engineering Day LinkedIn Live",
    description:
      "Participated in the Voices in Infosec LinkedIn Live event celebrating International Women in Engineering Day.",
    linkHref:
      "https://www.inwed.org.uk/activity/voices-in-infosec-linkedin-live-event/",
    waybackUrl:
      "https://web.archive.org/web/20240304171009/https://www.inwed.org.uk/activity/voices-in-infosec-linkedin-live-event/",
    llms: {
      section: "Podcasts and video",
      title: "Voices in Infosec LinkedIn Live — International Women in Engineering Day",
    },
  },
  {
    imageSrc: "/static/media/cisco-security-blogs.jpg",
    title: "Cisco Security Blogs by Jeff Bollinger",
    description:
      "Collection of security blog posts authored for Cisco covering incident response, web security, and threat analysis.",
    linkHref: "https://blogs.cisco.com/author/jeffbollinger",
    llms: {
      section: "Featured articles and blog posts",
      summary: "collected security posts on incident response, web security, and threat analysis",
    },
    imageFit: "contain",
    publisher: {
      name: "Cisco Systems, Inc.",
      url: "https://www.cisco.com/",
    },
  },
  {
    imageSrc:
      "/static/media/cisco-tac-security-podcast-websec.jpeg",
    title:
      "Cisco TAC Security Podcast: Web Security with Jeff Bollinger",
    description:
      "Podcast episode discussing how Cisco uses its own Web Security Appliance to protect its enterprise network.",
    linkHref:
      "https://podcasts.apple.com/us/podcast/how-cisco-uses-web-security-appliance-to-protect-its/id343898585?i=1000370866442",
    llms: {
      section: "Podcasts and video",
      summary: "protecting an enterprise network with Cisco's Web Security Appliance",
    },
  },
  {
    imageSrc: "/static/media/zdnet-linkedin-cut-time.jpeg",
    title:
      "ZDNet article: LinkedIn has massively cut time to detect threats",
    description:
      "ZDNet coverage of how LinkedIn dramatically reduced its mean time to detect security threats through platform modernization.",
    linkHref:
      "https://www.zdnet.com/article/linkedin-has-massively-cut-the-time-it-takes-to-detect-security-threats-heres-how-it-did-it/",
    llms: {
      section: "Press and interviews",
      title: "LinkedIn has massively cut the time it takes to detect security threats",
      summary: "ZDNet",
    },
  },
  {
    imageSrc:
      "/static/media/rsa-crafting-infosec-playbook-review.jpeg",
    title: "RSA: Crafting the Infosec Playbook Review",
    description:
      "RSA Conference review of Crafting the Infosec Playbook, highlighting the book's approach to security monitoring and incident response.",
    linkHref:
      "https://www.rsaconference.com/library/blog/crafting-the-infosec-playbook-security-monitoring-and-incident-response-master-pl",
    llms: {
      section: "Reviews and citations of *Crafting the Infosec Playbook*",
      title: "Crafting the Infosec Playbook: Security Monitoring and Incident Response Master Plan",
      summary: "RSA Conference review",
    },
  },
  {
    imageSrc: "/static/media/siem-books-amazon.jpeg",
    title: "SIEM Books on Amazon (Solutions Review)",
    description:
      "Crafting the Infosec Playbook featured among the highest-rated SIEM books on Amazon by Solutions Review.",
    linkHref:
      "https://solutionsreview.com/security-information-event-management/the-6-highest-rated-siem-books-available-on-amazon/",
    llms: {
      section: "Reviews and citations of *Crafting the Infosec Playbook*",
      title: "The 6 highest-rated SIEM books on Amazon",
      summary: "Solutions Review",
    },
  },
  {
    imageSrc:
      "/static/media/register-confirmation-bias-interview.jpeg",
    title:
      "Interview: Confirmation bias in incident response (The Register)",
    description:
      "The Register interview on the dangers of ego and confirmation bias in cybersecurity incident response.",
    linkHref:
      "https://www.theregister.com/2016/07/27/cisco_warns_responders_drop_ego_assimilate_with_the_ir_playbook/",
    llms: {
      section: "Press and interviews",
      title: "Confirmation bias in incident response",
      summary: "The Register interview",
    },
  },
  {
    imageSrc: "/static/media/acm-sigcas-responsible-disclosure.jpeg",
    title: "ACM SIGCAS: Responsible Disclosure",
    description:
      "ACM SIGCAS Computers and Society publication on responsible vulnerability disclosure practices.",
    linkHref:
      "https://dl.acm.org/doi/abs/10.1145/1111635.1111636",
    llms: {
      section: "Featured articles and blog posts",
      title: "Responsible Disclosure",
      summary: "ACM SIGCAS Computers and Society publication",
    },
  },
  {
    imageSrc: "/static/media/splunk-book-review.jpeg",
    title: "Splunk: Book review of Crafting the Infosec Playbook",
    description:
      "Splunk's recommended cybersecurity reading list featuring Crafting the Infosec Playbook.",
    linkHref:
      "https://www.splunk.com/en_us/blog/learn/cybersecurity-infosec-books.html",
    llms: {
      section: "Reviews and citations of *Crafting the Infosec Playbook*",
      title: "Cybersecurity / infosec recommended reading",
      summary: "Splunk",
    },
  },
  {
    imageSrc: "/static/media/cisco-cybersecurity-threat-hunting.jpg",
    title: "Cisco Cybersecurity Series: Threat Hunting (quoted)",
    description:
      "Quoted in the Cisco Cybersecurity Series whitepaper on threat hunting methodologies and best practices.",
    linkHref:
      "https://www.cisco.com/c/dam/global/en_uk/products/collateral/cybersecurity-series-2019-threat-hunting.pdf",
    llms: {
      section: "Reviews and citations of *Crafting the Infosec Playbook*",
    },
    publisher: {
      name: "Cisco Systems, Inc.",
      url: "https://www.cisco.com/",
    },
  },
  {
    imageSrc: "/static/media/cisco-it-case-study-web-security.jpeg",
    title: "Cisco IT Case Study: Web Security",
    description:
      "Cisco IT case study on deploying web security appliances to protect the enterprise network.",
    linkHref:
      "https://www.cisco.com/c/dam/en_us/about/ciscoitatwork/borderless_networks/docs/cisco_it_case_study_wsa.pdf",
    llms: {
      section: "Case studies",
      summary: "deploying web security appliances to protect the enterprise",
    },
    publisher: {
      name: "Cisco Systems, Inc.",
      url: "https://www.cisco.com/",
    },
  },
  {
    imageSrc: "/static/media/cisco-datacenter-network-ips.jpeg",
    title: "Cisco Datacenter Case Study: Network IPS",
    description:
      "Case study on CSIRT's deployment of network-based intrusion prevention systems in Cisco data centers.",
    linkHref:
      "https://www.cisco.com/c/dam/en_us/about/ciscoitatwork/downloads/ciscoitatwork/pdf/CSIRT_Network-Based_Intrusion_Prevention_System_Case_Study.pdf",
    llms: {
      section: "Case studies",
      title: "CSIRT Network-Based Intrusion Prevention System Case Study",
      summary: "Cisco data center IPS deployment",
    },
    publisher: {
      name: "Cisco Systems, Inc.",
      url: "https://www.cisco.com/",
    },
  },
  {
    imageSrc: "/static/media/unc-sils-article-logo.png",
    title: "Article on Jeff Bollinger from UNC SILS",
    description:
      "UNC School of Information and Library Science article on alumnus Jeff Bollinger and the Infosec Playbook publication.",
    linkHref:
      "https://sils.unc.edu/news/2015/bollinger-infosec-book",
    waybackUrl:
      "https://web.archive.org/web/20240221215048/https://sils.unc.edu/news/2015/bollinger-infosec-book",
    llms: {
      section: "Press and interviews",
      title: "Article on Jeff Bollinger and the Infosec Playbook",
      summary: "UNC School of Information and Library Science",
    },
    imageFit: "contain",
  },
  {
    imageSrc: "/static/media/sils-at-carolina-2015-fall-cover.jpg",
    title: "SILS @Carolina Fall 2015: Alumni News",
    description:
      "UNC School of Information and Library Science alumni magazine noting the publication of Crafting the InfoSec Playbook by O'Reilly Media (page 27).",
    linkHref:
      "https://www.jeff-bollinger.com/static/media/sils-at-carolina-2015-fall.pdf#page=27",
    llms: {
      section: "Press and interviews",
      summary: "UNC SILS alumni magazine note on the publication of *Crafting the InfoSec Playbook* (page 27)",
    },
    publisher: {
      name: "UNC School of Information and Library Science",
      url: "https://sils.unc.edu/",
    },
  },
  {
    imageSrc: "/static/media/sils-at-carolina-2004-spring-masthead.jpg",
    imageFit: "contain",
    title:
      "SILS students beat the attack: Game over Blaster, Nachi and Mydoom!",
    description:
      "2004 SILS newsletter feature on Jeff Bollinger's information security internship at Cisco Systems, defending the internal network against the Blaster, Nachi, and Mydoom worms (page 9).",
    linkHref:
      "https://www.jeff-bollinger.com/static/media/sils-at-carolina-2004-spring.pdf#page=9",
    llms: {
      section: "Press and interviews",
      summary: "UNC SILS newsletter, Spring 2004; feature on Jeff's information security internship at Cisco Systems (page 9)",
    },
    publisher: {
      name: "UNC School of Information and Library Science",
      url: "https://sils.unc.edu/",
    },
  },
  {
    imageSrc: "/static/media/oreilly-author-page.png",
    title: "O'Reilly Author Page for Jeff Bollinger",
    description:
      "Jeff Bollinger's author profile on O'Reilly Media, publisher of Crafting the Infosec Playbook.",
    linkHref: "https://www.oreilly.com/pub/au/6508",
    llms: {
      section: "Books",
      title: "O'Reilly author page for Jeff Bollinger",
      summary: "publisher profile",
    },
    imageFit: "contain",
  },
  {
    imageSrc: "/static/media/awesome-incident-response.svg",
    title:
      "Crafting the Infosec Playbook on Awesome Incident Response",
    description:
      "Crafting the Infosec Playbook listed on the curated Awesome Incident Response resource collection on GitHub.",
    linkHref:
      "https://github.com/meirwah/awesome-incident-response",
    llms: {
      section: "Reviews and citations of *Crafting the Infosec Playbook*",
      title: "Awesome Incident Response",
      summary: "curated GitHub resource list including the book",
    },
    imageFit: "contain",
  },
  {
    imageSrc: "/static/media/bsides-asheville-ad-weary.png",
    title:
      "Ad Weary - BSides Asheville Information Security Conference",
    description:
      "Video recording of the Ad Weary presentation at BSides Asheville on ad-ware threats and enterprise mitigation.",
    linkHref: "https://youtu.be/zfIAifhRMto?si=DFar-Sm7SSGcjQxv",
    videoId: "zfIAifhRMto",
    thumbnailUrl:
      "https://img.youtube.com/vi/zfIAifhRMto/hqdefault.jpg",
    uploadDate: "2018-06-13T06:39:12-07:00",
    imageFit: "contain",
  },
  {
    imageSrc: "/static/media/breaking-into-cybersecurity.webp",
    title:
      "Breaking into Cybersecurity with Jeff Bollinger - Incident Response",
    description:
      "Live discussion on breaking into the cybersecurity field with a focus on incident response career paths.",
    linkHref:
      "https://www.youtube.com/live/Bkbgzz4L8J4",
    llms: {
      section: "Podcasts and video",
      title: "Breaking into Cybersecurity with Jeff Bollinger — Incident Response",
      summary: "career paths into IR",
    },
    videoId: "Bkbgzz4L8J4",
    thumbnailUrl:
      "https://img.youtube.com/vi/Bkbgzz4L8J4/hqdefault.jpg",
    uploadDate: "2022-01-28T22:34:53-08:00",
    imageFit: "contain",
  },
  {
    imageSrc: "/static/media/linkedin-human-intuition.webp",
    title:
      "LinkedIn's Jeff Bollinger on the Role of Human Intuition in Addressing Security Challenges.",
    description:
      "Discussion on balancing automation with human intuition in security operations and incident response.",
    linkHref: "https://www.youtube.com/watch?v=1QfJwvNb_Uk",
    llms: {
      section: "Podcasts and video",
      title: "The Role of Human Intuition in Addressing Security Challenges (video)",
      summary: "video recording of the Detection at Scale interview; balancing automation with human judgment in security ops",
    },
    videoId: "1QfJwvNb_Uk",
    thumbnailUrl:
      "https://img.youtube.com/vi/1QfJwvNb_Uk/hqdefault.jpg",
    uploadDate: "2024-05-07T09:35:30-07:00",
    imageFit: "contain",
  },
];

/** Listed in llms.txt (and archived and link-checked) but not shown as cards. */
export const extraLinks: Link[] = [
  {
    title: "Amazon author page for Jeff Bollinger",
    linkHref:
      "https://www.amazon.com/Jeff-Bollinger/e/B00SPXA73Y",
    llms: {
      section: "Books",
      summary: "author profile aggregating books and bio",
    },
  },
  {
    title: "Big Security — Mining Mountains of Log Data to Find Bad Stuff",
    linkHref:
      "https://blogs.cisco.com/security/big-security-mining-mountains-of-log-data-to-find-bad-stuff-2",
    llms: {
      section: "Featured articles and blog posts",
      summary: "Cisco blog on enterprise-scale log mining for threat detection",
    },
  },
  {
    title: "To SIEM or Not to SIEM? Part I",
    linkHref:
      "https://blogs.cisco.com/security/to-siem-or-not-to-siem-part-i",
    llms: {
      section: "Featured articles and blog posts",
      summary: "Cisco blog on the pros and cons of SIEM vs. log management",
    },
  },
  {
    title: "To SIEM or Not to SIEM? Part II",
    linkHref:
      "https://blogs.cisco.com/security/to-siem-or-not-to-siem-part-ii",
    llms: {
      section: "Featured articles and blog posts",
      summary: "Cisco blog on SIEM correlation engines",
    },
  },
  {
    title: "Re-writing the CSIRT Playbook",
    linkHref:
      "https://www.jeff-bollinger.com/static/media/first-2013-rewriting-the-csirt-playbook.pdf",
    llms: {
      section: "Conference talks and presentations",
      summary: "FIRST Technical Colloquium Amsterdam, 2013; foundational talk on building a structured CSIRT playbook",
    },
  },
  {
    title: "The Role of Human Intuition in Addressing Security Challenges (Detection at Scale podcast)",
    linkHref:
      "https://panther.com/podcasts/linkedins-jeff-bollinger-on-the-role-of-human-intuition-in-addressing-security-challenges",
    llms: {
      section: "Podcasts and video",
      summary: "Panther's Detection at Scale podcast episode page with show notes",
    },
  },
];
