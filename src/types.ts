/**
 * Types definition for LeagenJ SaaS Platform
 */

export interface Lead {
  id: string;
  name: string;
  title: string;
  company: string;
  industry: string;
  location: string;
  email: string;
  linkedInUrl: string;
  avatarUrl: string;
  experienceYears: number;
  interests: string[];
  status: 'new' | 'contacted' | 'interested' | 'replied' | 'bounced' | 'unqualified';
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  avatarUrl: string;
  source: 'linkedin' | 'email' | 'twitter' | 'whatsapp';
  text: string;
  timestamp: string;
  isSelf: boolean;
  status: 'read' | 'unread' | 'replied';
}

export interface Conversation {
  id: string;
  contactName: string;
  title: string;
  company: string;
  avatarUrl: string;
  lastMessage: string;
  timestamp: string;
  source: 'linkedin' | 'email' | 'twitter' | 'whatsapp';
  unreadCount: number;
  messages: Message[];
}

export interface CampaignNode {
  id: string;
  type: 'target_audience' | 'linkedin_connect' | 'linkedin_message' | 'email_send' | 'delay' | 'followup' | 'end';
  title: string;
  description: string;
  durationDays?: number;
  status?: 'active' | 'draft' | 'configured';
  config: Record<string, any>;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'draft';
  nodes: CampaignNode[];
  selectedTemplate: string;
  sentCount: number;
  replyCount: number;
  conversionPercentage: number;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Member';
  status: 'Active' | 'Pending' | 'Inactive';
  addedDate: string;
  avatarUrl: string;
}

export interface CampaignPerfStat {
  name: string;
  sent: number;
  replies: number;
  conversion: number;
}

export interface CrmIntegration {
  id: string;
  name: string;
  icon: string;
  description: string;
  isConnected: boolean;
  type: 'crm' | 'auth' | 'automation';
  apiConfigured: boolean;
}
