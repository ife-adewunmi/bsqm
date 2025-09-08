'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Download, 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  Calendar,
  Users,
  TrendingUp,
  Building,
  DollarSign
} from 'lucide-react';
import { WaitlistService } from '@/lib/services/waitlist';

interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  user_type: 'client' | 'sales-rep' | 'investor';
  interests: string[] | null;
  message: string | null;
  created_at: string;
}

export default function WaitlistPage() {
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<WaitlistEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [stats, setStats] = useState({
    total: 0,
    clients: 0,
    salesReps: 0,
    investors: 0
  });

  useEffect(() => {
    loadWaitlistData();
  }, []);

  useEffect(() => {
    filterEntries();
  }, [entries, searchTerm, filterType]);

  const loadWaitlistData = async () => {
    try {
      const data = await WaitlistService.getAll();
      setEntries(data);
      calculateStats(data);
    } catch (error) {
      console.error('Error loading waitlist data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data: WaitlistEntry[]) => {
    setStats({
      total: data.length,
      clients: data.filter(entry => entry.user_type === 'client').length,
      salesReps: data.filter(entry => entry.user_type === 'sales-rep').length,
      investors: data.filter(entry => entry.user_type === 'investor').length
    });
  };

  const filterEntries = () => {
    let filtered = entries;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(entry =>
        entry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (entry.phone && entry.phone.includes(searchTerm))
      );
    }

    // Filter by user type
    if (filterType !== 'all') {
      filtered = filtered.filter(entry => entry.user_type === filterType);
    }

    setFilteredEntries(filtered);
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'User Type', 'Interests', 'Message', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...filteredEntries.map(entry => [
        `"${entry.name}"`,
        `"${entry.email}"`,
        `"${entry.phone || ''}"`,
        `"${entry.user_type}"`,
        `"${entry.interests?.join('; ') || ''}"`,
        `"${entry.message || ''}"`,
        `"${new Date(entry.created_at).toLocaleString()}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `waitlist-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getUserTypeColor = (userType: string) => {
    switch (userType) {
      case 'client': return 'bg-brand-dark-teal text-white';
      case 'sales-rep': return 'bg-brand-light-green text-brand-dark-teal';
      case 'investor': return 'bg-brand-light-brown text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-dark-teal"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Waitlist Management</h1>
            <p className="text-gray-600 mt-1">Manage and analyze your waitlist entries</p>
          </div>
          <Button onClick={exportToCSV} className="mt-4 sm:mt-0">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clients</CardTitle>
              <Building className="h-4 w-4 text-brand-dark-teal" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-brand-dark-teal">{stats.clients}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sales Reps</CardTitle>
              <TrendingUp className="h-4 w-4 text-brand-light-green" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-brand-light-green">{stats.salesReps}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Investors</CardTitle>
              <DollarSign className="h-4 w-4 text-brand-light-brown" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-brand-light-brown">{stats.investors}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filters & Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="client">Clients</SelectItem>
                  <SelectItem value="sales-rep">Sales Reps</SelectItem>
                  <SelectItem value="investor">Investors</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Entries Table */}
        <Card>
          <CardHeader>
            <CardTitle>Waitlist Entries ({filteredEntries.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Interests</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Message</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEntries.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell className="font-medium">{entry.name}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm">
                            <Mail className="h-3 w-3" />
                            {entry.email}
                          </div>
                          {entry.phone && (
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <Phone className="h-3 w-3" />
                              {entry.phone}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getUserTypeColor(entry.user_type)}>
                          {entry.user_type.replace('-', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {entry.interests && entry.interests.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {entry.interests.slice(0, 2).map((interest, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {interest}
                              </Badge>
                            ))}
                            {entry.interests.length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{entry.interests.length - 2}
                              </Badge>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400">None</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="h-3 w-3" />
                          {formatDate(entry.created_at)}
                        </div>
                      </TableCell>
                      <TableCell>
                        {entry.message ? (
                          <div className="max-w-xs truncate" title={entry.message}>
                            {entry.message}
                          </div>
                        ) : (
                          <span className="text-gray-400">No message</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}