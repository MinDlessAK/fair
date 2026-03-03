'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type ComplaintCategory = 'corporate' | 'consumer' | 'influencer' | 'digital';
export type ComplaintStatus = 'pending' | 'under_review' | 'resolved';
export type ReportType = 'support' | 'police' | 'brand';

export interface Complaint {
  id: string;
  userId: string;
  category: ComplaintCategory;
  title: string;
  description: string;
  targetBrand: string;
  rating: number;
  attachments: string[];
  location?: string;
  status: ComplaintStatus;
  reportTypes: ReportType[];
  createdAt: Date;
  updatedAt: Date;
}

interface ComplaintsContextType {
  complaints: Complaint[];
  addComplaint: (complaint: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateComplaint: (id: string, updates: Partial<Complaint>) => void;
  getComplaintById: (id: string) => Complaint | undefined;
  getUserComplaints: (userId: string) => Complaint[];
  deleteComplaint: (id: string) => void;
}

const ComplaintsContext = createContext<ComplaintsContextType | undefined>(undefined);

// Mock data generator
const generateMockComplaints = (): Complaint[] => [
  {
    id: '1',
    userId: 'user-1',
    category: 'corporate',
    title: 'Misleading marketing practices',
    description: 'Company made false claims about product benefits',
    targetBrand: 'TechCorp Ltd',
    rating: 2,
    attachments: [],
    location: 'New York, NY',
    status: 'under_review',
    reportTypes: ['support', 'brand'],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: '2',
    userId: 'user-1',
    category: 'consumer',
    title: 'Defective product received',
    description: 'Product stopped working after 2 days of use',
    targetBrand: 'ElectroGear',
    rating: 1,
    attachments: [],
    location: 'Los Angeles, CA',
    status: 'pending',
    reportTypes: ['support'],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

export function ComplaintsProvider({ children }: { children: React.ReactNode }) {
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  // Load complaints from localStorage on mount
  useEffect(() => {
    const storedComplaints = localStorage.getItem('complaints');
    if (storedComplaints) {
      const parsed = JSON.parse(storedComplaints, (key, value) => {
        if (key === 'createdAt' || key === 'updatedAt') {
          return new Date(value);
        }
        return value;
      });
      setComplaints(parsed);
    } else {
      // Initialize with mock data
      const mockData = generateMockComplaints();
      setComplaints(mockData);
      localStorage.setItem('complaints', JSON.stringify(mockData));
    }
  }, []);

  const addComplaint = (complaint: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newComplaint: Complaint = {
      ...complaint,
      id: `complaint-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const updated = [...complaints, newComplaint];
    setComplaints(updated);
    localStorage.setItem('complaints', JSON.stringify(updated));
  };

  const updateComplaint = (id: string, updates: Partial<Complaint>) => {
    const updated = complaints.map((c) =>
      c.id === id
        ? {
            ...c,
            ...updates,
            updatedAt: new Date(),
          }
        : c
    );
    setComplaints(updated);
    localStorage.setItem('complaints', JSON.stringify(updated));
  };

  const getComplaintById = (id: string) => {
    return complaints.find((c) => c.id === id);
  };

  const getUserComplaints = (userId: string) => {
    return complaints.filter((c) => c.userId === userId);
  };

  const deleteComplaint = (id: string) => {
    const updated = complaints.filter((c) => c.id !== id);
    setComplaints(updated);
    localStorage.setItem('complaints', JSON.stringify(updated));
  };

  return (
    <ComplaintsContext.Provider
      value={{ complaints, addComplaint, updateComplaint, getComplaintById, getUserComplaints, deleteComplaint }}
    >
      {children}
    </ComplaintsContext.Provider>
  );
}

export function useComplaints() {
  const context = useContext(ComplaintsContext);
  if (context === undefined) {
    throw new Error('useComplaints must be used within ComplaintsProvider');
  }
  return context;
}
