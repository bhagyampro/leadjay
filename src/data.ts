import { Conversation, Lead, Campaign, TeamMember, CrmIntegration } from './types';

export const initialConversations: Conversation[] = [
  {
    id: 'conv-1',
    contactName: 'Jessica Taylor',
    title: 'VP of Growth',
    company: 'CloudFlow Technologies',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    lastMessage: 'Hey! Your product value prop looks compelling. Do you have 15 minutes to demo this Thursday afternoon?',
    timestamp: '10:42 AM',
    source: 'linkedin',
    unreadCount: 1,
    messages: [
      {
        id: 'msg-1-1',
        senderId: 'self',
        senderName: 'Me',
        avatarUrl: '/avatar-default.png',
        source: 'linkedin',
        text: 'Hi Jessica, noticed CloudFlow is expanding its sales team on LinkedIn. Wondering how you are ensuring outbound quality at that scale?',
        timestamp: 'Yesterday, 2:15 PM',
        isSelf: true,
        status: 'read'
      },
      {
        id: 'msg-1-2',
        senderId: 'jessica',
        senderName: 'Jessica Taylor',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        source: 'linkedin',
        text: 'Honestly, outbound template fatigue is our biggest roadblock right now. Conversions have dipped 35%. What is your alternative?',
        timestamp: 'Yesterday, 5:30 PM',
        isSelf: false,
        status: 'read'
      },
      {
        id: 'msg-1-3',
        senderId: 'self',
        senderName: 'Me',
        avatarUrl: '/avatar-default.png',
        source: 'linkedin',
        text: 'We leverage AI-native hyper-personalization at the lead research step, auto-filtering outdated profiles. It is spiking conversion rates back to 12% on average.',
        timestamp: '9:00 AM',
        isSelf: true,
        status: 'read'
      },
      {
        id: 'msg-1-4',
        senderId: 'jessica',
        senderName: 'Jessica Taylor',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        source: 'linkedin',
        text: 'Hey! Your product value prop looks compelling. Do you have 15 minutes to demo this Thursday afternoon?',
        timestamp: '10:42 AM',
        isSelf: false,
        status: 'unread'
      }
    ]
  },
  {
    id: 'conv-2',
    contactName: 'James Smith',
    title: 'Sales Operations Manager',
    company: 'Fintech Spark',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    lastMessage: 'Got the follow-up email. Let me loop in our tech director first.',
    timestamp: 'Yesterday',
    source: 'email',
    unreadCount: 0,
    messages: [
      {
        id: 'msg-2-1',
        senderId: 'self',
        senderName: 'Me',
        avatarUrl: '/avatar-default.png',
        source: 'email',
        text: 'Hello James, sent you a quick LinkedIn ping. Wanted to understand what CRM you guys currently run over at Fintech Spark.',
        timestamp: '3 Days Ago',
        isSelf: true,
        status: 'read'
      },
      {
        id: 'msg-2-2',
        senderId: 'james',
        senderName: 'James Smith',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        source: 'email',
        text: 'Hi! We run Salesforce, but standard record syncing is always a headache for outbound leads. How deep is your integration?',
        timestamp: '2 Days Ago',
        isSelf: false,
        status: 'read'
      },
      {
        id: 'msg-2-3',
        senderId: 'self',
        senderName: 'Me',
        avatarUrl: '/avatar-default.png',
        source: 'email',
        text: 'We support instant two-way synchronization. Toggling "Stop Outbound on Reply" automatically updates Salesforce in under 5 seconds.',
        timestamp: 'Yesterday, 11:15 AM',
        isSelf: true,
        status: 'read'
      },
      {
        id: 'msg-2-4',
        senderId: 'james',
        senderName: 'James Smith',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        source: 'email',
        text: 'Got the follow-up email. Let me loop in our tech director first.',
        timestamp: 'Yesterday, 3:45 PM',
        isSelf: false,
        status: 'read'
      }
    ]
  },
  {
    id: 'conv-3',
    contactName: 'Alex Johnson',
    title: 'Founder & CEO',
    company: 'Solio Web3',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    lastMessage: 'Awesome post on LinkedIn about multi-channel compound growth. Let us sync next week.',
    timestamp: '2 Days Ago',
    source: 'twitter',
    unreadCount: 0,
    messages: [
      {
        id: 'msg-3-1',
        senderId: 'self',
        senderName: 'Me',
        avatarUrl: '/avatar-default.png',
        source: 'twitter',
        text: 'Hey Alex! Caught your latest launch announce. Fantastic traction.',
        timestamp: '4 Days Ago',
        isSelf: true,
        status: 'read'
      },
      {
        id: 'msg-3-2',
        senderId: 'alex',
        senderName: 'Alex Johnson',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        source: 'twitter',
        text: 'Awesome post on LinkedIn about multi-channel compound growth. Let us sync next week.',
        timestamp: '2 Days Ago',
        isSelf: false,
        status: 'read'
      }
    ]
  },
  {
    id: 'conv-4',
    contactName: 'Emily Davis',
    title: 'Director of Business Development',
    company: 'HealthSphere Corp',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    lastMessage: 'Could you email me the security whitepaper? compliance is critical for us.',
    timestamp: '3 Days Ago',
    source: 'whatsapp',
    unreadCount: 0,
    messages: [
      {
        id: 'msg-4-1',
        senderId: 'emily',
        senderName: 'Emily Davis',
        avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
        source: 'whatsapp',
        text: 'Could you email me the security whitepaper? compliance is critical for us.',
        timestamp: '3 Days Ago',
        isSelf: false,
        status: 'read'
      }
    ]
  }
];

export const initialLeads: Lead[] = [
  {
    id: 'lead-1',
    name: 'Sarah Jenkins',
    title: 'Strategic Alliances lead',
    company: 'Stripe SaaS',
    industry: 'SaaS',
    location: 'USA (San Francisco, CA)',
    email: 's.jenkins@stripe.com',
    linkedInUrl: 'https://linkedin.com/in/sarah-jenkins-stripe-replica',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    experienceYears: 6,
    interests: ['Partnerships', 'Fintech integration', 'Outbound strategy'],
    status: 'new'
  },
  {
    id: 'lead-2',
    name: 'Marcus Thorne',
    title: 'Chief Technology Officer',
    company: 'SecurX Web3',
    industry: 'Web3',
    location: 'Remote (London, UK)',
    email: 'm.thorne@securx.io',
    linkedInUrl: 'https://linkedin.com/in/marcus-thorne-web3-replica',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    experienceYears: 11,
    interests: ['Data Security', 'Smart Contracts', 'Zero Knowledge Cryptography'],
    status: 'contacted'
  },
  {
    id: 'lead-3',
    name: 'Elena Rodriguez',
    title: 'Product Owner, Billing',
    company: 'PaySpark Fintech',
    industry: 'Fintech',
    location: 'EU (Madrid, Spain)',
    email: 'elena.rodriguez@payspark.ai',
    linkedInUrl: 'https://linkedin.com/in/elena-rodriguez-payspark',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    experienceYears: 4,
    interests: ['Customer Scaling', 'Stripe Connect', 'Localization'],
    status: 'interested'
  },
  {
    id: 'lead-4',
    name: 'Jonathan Miller',
    title: 'Head of Sales Operations',
    company: 'GlowHealth AI',
    industry: 'HealthTech',
    location: 'USA (Boston, MA)',
    email: 'j.miller@glowhealth.co',
    linkedInUrl: 'https://linkedin.com/in/jonathan-miller-glowhealth',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    experienceYears: 8,
    interests: ['HIPAA Automation', 'Salesforce sync', 'Inbound loops'],
    status: 'replied'
  },
  {
    id: 'lead-5',
    name: 'Claire Dupont',
    title: 'Marketing Director',
    company: 'Veloce Logistics',
    industry: 'SaaS',
    location: 'EU (Paris, France)',
    email: 'claire.dupont@veloce.fr',
    linkedInUrl: 'https://linkedin.com/in/claire-dupont-veloce',
    avatarUrl: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=150&auto=format&fit=crop&q=80',
    experienceYears: 5,
    interests: ['Organic traffic creation', 'HubSpot integrations', 'Copywriting'],
    status: 'new'
  },
  {
    id: 'lead-6',
    name: 'Arjun Mehta',
    title: 'VP of Product',
    company: 'DexTrade',
    industry: 'Fintech',
    location: 'Remote (Mumbai, India)',
    email: 'arjun@dextrade.com',
    linkedInUrl: 'https://linkedin.com/in/arjun-mehta-dextrade',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    experienceYears: 9,
    interests: ['Liquidity Pools', 'Liquidity API', 'Crypto custody'],
    status: 'new'
  },
  {
    id: 'lead-7',
    name: 'Sophie Nilsson',
    title: 'Growth Specialist',
    company: 'Svea SaaS',
    industry: 'SaaS',
    location: 'EU (Stockholm, Sweden)',
    email: 'sophie@sveasaas.se',
    linkedInUrl: 'https://linkedin.com/in/sophie-nilsson-sweden',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    experienceYears: 3,
    interests: ['B2B SEO', 'Growth hacking', 'Lead validation'],
    status: 'new'
  },
  {
    id: 'lead-8',
    name: 'David Vance',
    title: 'Director of IT Security',
    company: 'CyberGuard Pro',
    industry: 'Web3',
    location: 'USA (Austin, TX)',
    email: 'd.vance@cyberguard.pro',
    linkedInUrl: 'https://linkedin.com/in/david-vance-cyberguard',
    avatarUrl: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=150&auto=format&fit=crop&q=80',
    experienceYears: 12,
    interests: ['Penetration testing', 'DevOps audit', 'SOC 2 verification'],
    status: 'new'
  }
];

export const initialCampaigns: Campaign[] = [
  {
    id: 'camp-1',
    name: 'Outbound Mastery Q4',
    status: 'active',
    selectedTemplate: 'warm_outreach_v2',
    sentCount: 1420,
    replyCount: 184,
    conversionPercentage: 12.9,
    nodes: [
      {
        id: 'node-1',
        type: 'target_audience',
        title: 'Target Audience Selection',
        description: 'VPs of Growth and Sales Directors in SaaS, 50-200 employees, USA & UK locations.',
        status: 'configured',
        config: { filters: { industries: ['SaaS'], geography: ['USA', 'UK'], headcount: ['50-200'] } }
      },
      {
        id: 'node-2',
        type: 'linkedin_connect',
        title: 'LinkedIn: Automatic Connect',
        description: 'Sends invitation note: "Hey [Name], came across your latest growth strategies post..."',
        status: 'configured',
        config: { customNote: 'Hey {{Name}}, loved your latest post on growth bottlenecks. Let\'s connect.' }
      },
      {
        id: 'node-3',
        type: 'delay',
        title: 'Delay: 3 Days',
        description: 'Wait 3 days for the prospect to accept connection request & read profile.',
        durationDays: 3,
        status: 'configured',
        config: { waitTime: 3 }
      },
      {
        id: 'node-4',
        type: 'linkedin_message',
        title: 'LinkedIn: Message Sequence 1',
        description: 'Hyper-personalized value pitch discussing our localized Lead generation insights.',
        status: 'configured',
        config: { body: 'Hey {{First_Name}}, quick question: how is {{Company}} optimizing multi-channel outreach conversions currently? We developed a fully automated AI validation engine that removes generic script fatiguing. Love to get your thoughts!' }
      },
      {
        id: 'node-5',
        type: 'delay',
        title: 'Delay: 4 Days',
        description: 'In case of no reply, trigger fallback custom cold email sequence.',
        durationDays: 4,
        status: 'configured',
        config: { waitTime: 4 }
      },
      {
        id: 'node-6',
        type: 'email_send',
        title: 'Email Sequence: Fallback Pitch',
        description: 'Inbox pitch sent securely from custom sender accounts (SMTP configured).',
        status: 'configured',
        config: { subject: 'LeagenJ automated proof of concept for {{Company}}', body: 'Hi {{First_Name}},\n\nTried routing a LinkedIn connection earlier but wanted to respect your inbox. Are you still leading the expansion efforts over at {{Company}}?\n\nOur system helps scale outbound with absolute specificity. Here is a brief look at some data we ran on Stripe: a 4.2x engagement bump. Let me know if you can sync!\n\nBest,\nSales Growth Architect' }
      },
      {
        id: 'node-7',
        type: 'end',
        title: 'Stop Sequence on Reply',
        description: 'If lead replies via LinkedIn or Email, stop subsequence node runs and sync CRM.',
        status: 'configured',
        config: { crmAction: 'create_deal_hubspot' }
      }
    ]
  },
  {
    id: 'camp-2',
    name: 'Inbound Newsletter Leads',
    status: 'draft',
    selectedTemplate: 'newsletter_welcome',
    sentCount: 0,
    replyCount: 0,
    conversionPercentage: 0,
    nodes: [
      {
        id: 'node-21',
        type: 'target_audience',
        title: 'Target Segment',
        description: 'Subscribers who filled out the ebook lead capture form.',
        status: 'configured',
        config: { formId: 'ebook_outreach_sec_2026' }
      },
      {
        id: 'node-22',
        type: 'email_send',
        title: 'Email: Immediate Delivery',
        description: 'Sends the PDF asset link and custom greetings introducing LeagenJ.',
        status: 'configured',
        config: { subject: 'Your outbound validation guide (PDF enclosed)', body: 'Hi {{First_Name}}, here is your guide!' }
      }
    ]
  }
];

export const initialTeamMembers: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Jennifer Aniston (Me)',
    email: 'jennifer.a@leagenj.com',
    role: 'Admin',
    status: 'Active',
    addedDate: '2026-01-10',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'team-2',
    name: 'David Chen',
    email: 'd.chen@leagenj.com',
    role: 'Manager',
    status: 'Active',
    addedDate: '2026-02-14',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'team-3',
    name: 'Sarah Vance',
    email: 's.vance@leagenj.com',
    role: 'Member',
    status: 'Active',
    addedDate: '2026-03-01',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'team-4',
    name: 'Robert Downey',
    email: 'r.downey@leagenj.com',
    role: 'Member',
    status: 'Pending',
    addedDate: '2026-05-18',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  }
];

export const initialIntegrations: CrmIntegration[] = [
  {
    id: 'int-hubspot',
    name: 'HubSpot CRM',
    icon: 'HubSpot',
    description: 'Sync replies, deals, and lead statuses directly into your contact pipelining.',
    isConnected: true,
    type: 'crm',
    apiConfigured: true
  },
  {
    id: 'int-salesforce',
    name: 'Salesforce',
    icon: 'Salesforce',
    description: 'Map custom lead properties and sync outbound sequences with standard Salesforce campaigns.',
    isConnected: false,
    type: 'crm',
    apiConfigured: false
  },
  {
    id: 'int-pipedrive',
    name: 'Pipedrive',
    icon: 'Pipedrive',
    description: 'Simulate instant outbound status tracking inside specialized deals pipeline.',
    isConnected: false,
    type: 'crm',
    apiConfigured: false
  },
  {
    id: 'int-zapier',
    name: 'Zapier Webhooks',
    icon: 'Zapier',
    description: 'Trigger 5,000+ custom automations when a prospect responds or books an intro call.',
    isConnected: true,
    type: 'automation',
    apiConfigured: true
  },
  {
    id: 'int-gmail',
    name: 'Google Workspace SMTP',
    icon: 'Google',
    description: 'Authorize personalized message sending from your custom business email domain.',
    isConnected: true,
    type: 'auth',
    apiConfigured: true
  }
];
