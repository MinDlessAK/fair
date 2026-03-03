'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useComplaints, type Complaint, type ComplaintStatus } from '@/contexts/ComplaintsContext';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, Clock, BarChart3 } from 'lucide-react';

export default function AdminPage() {
  const { user } = useAuth();
  const { complaints, updateComplaint } = useComplaints();
  const router = useRouter();
  const [selectedComplaint, setSelectedComplaint] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<ComplaintStatus | 'all'>('all');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/');
    }
  }, [user, router]);

  if (!user || user.role !== 'admin') {
    return null;
  }

  const filteredComplaints =
    filterStatus === 'all'
      ? complaints
      : complaints.filter((c) => c.status === filterStatus);

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === 'pending').length,
    underReview: complaints.filter((c) => c.status === 'under_review').length,
    resolved: complaints.filter((c) => c.status === 'resolved').length,
  };

  const handleStatusChange = (complaintId: string, newStatus: ComplaintStatus) => {
    updateComplaint(complaintId, { status: newStatus });
  };

  const categoryIcons: Record<string, string> = {
    corporate: '🏢',
    consumer: '🛍️',
    influencer: '📱',
    digital: '💻',
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Review and manage all customer complaints
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 border-2 border-primary/20">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Complaints</p>
                  <p className="text-4xl font-bold text-foreground">{stats.total}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-primary opacity-50" />
              </div>
            </Card>

            <Card className="p-6 border-2 border-yellow-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Pending</p>
                  <p className="text-4xl font-bold text-yellow-600">{stats.pending}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-yellow-600 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 border-2 border-blue-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Under Review</p>
                  <p className="text-4xl font-bold text-blue-600">{stats.underReview}</p>
                </div>
                <Clock className="w-8 h-8 text-blue-600 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 border-2 border-green-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Resolved</p>
                  <p className="text-4xl font-bold text-green-600">{stats.resolved}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600 opacity-50" />
              </div>
            </Card>
          </div>

          {/* Filters */}
          <div className="mb-6 flex gap-2 flex-wrap">
            {(['all', 'pending', 'under_review', 'resolved'] as const).map((status) => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                size="sm"
              >
                {status === 'all'
                  ? 'All'
                  : status === 'pending'
                    ? 'Pending'
                    : status === 'under_review'
                      ? 'Under Review'
                      : 'Resolved'}
              </Button>
            ))}
          </div>

          {/* Complaints Table */}
          {filteredComplaints.length === 0 ? (
            <Card className="p-12 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h2 className="text-2xl font-bold text-foreground mb-2">No complaints found</h2>
              <p className="text-muted-foreground">
                {filterStatus === 'all'
                  ? 'There are no complaints yet.'
                  : `There are no ${filterStatus} complaints.`}
              </p>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredComplaints.map((complaint) => (
                <Card key={complaint.id} className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{categoryIcons[complaint.category]}</span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-semibold text-foreground">{complaint.title}</h3>
                            <Badge variant="outline" className="text-xs">
                              {complaint.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Submitted by {complaint.userId} • {new Date(complaint.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-4">{complaint.description.substring(0, 200)}...</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Target</p>
                          <p className="font-semibold text-foreground">{complaint.targetBrand}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Rating</p>
                          <p className="font-semibold text-foreground">{'⭐'.repeat(complaint.rating)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Status</p>
                          <p className="font-semibold text-foreground capitalize">
                            {complaint.status.replace('_', ' ')}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Report Types</p>
                          <p className="font-semibold text-foreground">{complaint.reportTypes.length} selected</p>
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedComplaint(
                        selectedComplaint === complaint.id ? null : complaint.id
                      )}
                    >
                      {selectedComplaint === complaint.id ? 'Hide' : 'View'}
                    </Button>
                  </div>

                  {/* Expanded Details */}
                  {selectedComplaint === complaint.id && (
                    <div className="mt-6 pt-6 border-t space-y-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Full Description</h4>
                        <p className="text-muted-foreground whitespace-pre-wrap">{complaint.description}</p>
                      </div>

                      {complaint.location && (
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Location</h4>
                          <p className="text-muted-foreground">{complaint.location}</p>
                        </div>
                      )}

                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Report Types</h4>
                        <div className="flex flex-wrap gap-2">
                          {complaint.reportTypes.map((type) => (
                            <Badge key={type} variant="secondary" className="capitalize">
                              {type === 'support'
                                ? 'Customer Support'
                                : type === 'brand'
                                  ? 'Brand/Company'
                                  : 'Authorities'}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="border-t pt-6">
                        <h4 className="font-semibold text-foreground mb-4">Update Status</h4>
                        <div className="flex flex-wrap gap-2">
                          {(['pending', 'under_review', 'resolved'] as const).map((status) => (
                            <Button
                              key={status}
                              variant={complaint.status === status ? 'default' : 'outline'}
                              size="sm"
                              onClick={() => handleStatusChange(complaint.id, status)}
                              className="capitalize"
                            >
                              {status === 'pending'
                                ? 'Pending'
                                : status === 'under_review'
                                  ? 'Under Review'
                                  : 'Resolved'}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
