'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Gem,
  Video,
  Bell,
  Plus,
  Edit2,
  Trash2,
  Upload,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
  Loader2,
  Download,
  FileText,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface Certificate {
  id: string;
  certificateNumber: string;
  imageUrl: string;
  createdAt: string;
}

interface Vlog {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  createdAt: string;
}

interface Popup {
  id: string;
  title: string;
  message: string;
  imageUrl: string;
  active: boolean;
  createdAt: string;
}

interface WelcomeScreen {
  id: string;
  title: string;
  bannerImage: string;
  activeStatus: boolean;
  createdAt: string;
}

interface SampleCertificate {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string;
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

type SortField = 'createdAt' | 'title' | 'name';
type SortOrder = 'asc' | 'desc';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { toast } = useToast();

  // Data states
  const [loading, setLoading] = useState(true);
  const [adminName, setAdminName] = useState('Admin Dashboard');
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [vlogs, setBlogs] = useState<Vlog[]>([]);
  const [popups, setPopups] = useState<Popup[]>([]);
  const [welcomeScreens, setWelcomeScreens] = useState<WelcomeScreen[]>([]);
  const [sampleCertificates, setSampleCertificates] = useState<SampleCertificate[]>([]);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Search states
  const [searchTerm, setSearchTerm] = useState('');

  // Sort states
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Dialog states
  const [certDialogOpen, setCertDialogOpen] = useState(false);
  const [bulkUploadDialogOpen, setBulkUploadDialogOpen] = useState(false);
  const [vlogDialogOpen, setVlogDialogOpen] = useState(false);
  const [popupDialogOpen, setPopupDialogOpen] = useState(false);
  const [welcomeDialogOpen, setWelcomeDialogOpen] = useState(false);
  const [sampleCertDialogOpen, setSampleCertDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ type: string; id: string; name: string } | null>(null);

  // Form states
  const [editingItem, setEditingItem] = useState<any>(null);
  const [certificateForm, setCertificateForm] = useState({ certificateNumber: '', imageUrl: '', imageFile: null as File | null });
  const [vlogForm, setVlogForm] = useState({ title: '', description: '', thumbnail: '', videoUrl: '' });
  const [popupForm, setPopupForm] = useState({ title: '', message: '', imageUrl: '', active: true });
  const [welcomeForm, setWelcomeForm] = useState({ title: '', bannerImage: '', activeStatus: false });
  const [sampleCertForm, setSampleCertForm] = useState({ title: '', description: '', imageUrl: '', imageFile: null as File | null, order: 0, active: true });

  // Upload states
  const [uploading, setUploading] = useState(false);
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [bulkUploadResults, setBulkUploadResults] = useState<any>(null);

  // Active tab
  const [activeTab, setActiveTab] = useState('certificates');

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    // Fetch admin name from localStorage for navbar
    try {
      const adminData = localStorage.getItem('admin');
      if (adminData) {
        const admin = JSON.parse(adminData);
        setAdminName(admin.name || 'Admin Dashboard');
      }
    } catch (error) {
      console.error('Error parsing admin data:', error);
    }

    fetchData();
  }, [router]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [certRes, vlogRes, popupRes, welcomeRes, sampleCertRes] = await Promise.all([
        fetch('/api/certificates', {
          headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` },
        }),
        fetch('/api/vlogs'),
        fetch('/api/popup', {
          headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` },
        }),
        fetch('/api/welcome-screen', {
          headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` },
        }),
        fetch('/api/sample-certificates', {
          headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` },
        }),
      ]);

      if (certRes.ok) setCertificates((await certRes.json()).certificates || []);
      if (vlogRes.ok) setBlogs(await vlogRes.json());
      if (popupRes.ok) setPopups(await popupRes.json());
      if (welcomeRes.ok) setWelcomeScreens(await welcomeRes.json());
      if (sampleCertRes.ok) setSampleCertificates(await sampleCertRes.json());
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: 'Error',
        description: 'Failed to load data. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  // Filtered and sorted data
  const filteredData = useMemo(() => {
    let data: any[] = [];
    let nameField: string = 'title';

    if (activeTab === 'certificates') {
      data = certificates;
      nameField = 'certificateNumber';
    } else if (activeTab === 'vlogs') {
      data = vlogs;
      nameField = 'title';
    } else if (activeTab === 'popups') {
      data = popups;
      nameField = 'title';
    } else if (activeTab === 'welcome') {
      data = welcomeScreens;
      nameField = 'title';
    } else if (activeTab === 'sample-certificates') {
      data = sampleCertificates;
      nameField = 'title';
    }

    // Filter by search
    const filtered = data.filter((item: any) => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        item[nameField]?.toLowerCase().includes(term) ||
        item.id?.toLowerCase().includes(term)
      );
    });

    // Sort
    return filtered.sort((a: any, b: any) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      if (!aValue || !bValue) return 0;
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [certificates, vlogs, popups, welcomeScreens, sampleCertificates, searchTerm, sortField, sortOrder, activeTab]);

  // Paginated data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const openEditDialog = (item: any) => {
    setEditingItem(item);
    if (activeTab === 'certificates') {
      setCertificateForm({ certificateNumber: item.certificateNumber, imageUrl: item.imageUrl, imageFile: null });
      setCertDialogOpen(true);
    } else if (activeTab === 'vlogs') {
      setVlogForm({ title: item.title, description: item.description, thumbnail: item.thumbnail, videoUrl: item.videoUrl });
      setVlogDialogOpen(true);
    } else if (activeTab === 'popups') {
      setPopupForm({ title: item.title, message: item.message, imageUrl: item.imageUrl, active: item.active });
      setPopupDialogOpen(true);
    } else if (activeTab === 'welcome') {
      setWelcomeForm({ title: item.title, bannerImage: item.bannerImage, activeStatus: item.activeStatus });
      setWelcomeDialogOpen(true);
    } else if (activeTab === 'sample-certificates') {
      setSampleCertForm({ title: item.title, description: item.description || '', imageUrl: item.imageUrl, imageFile: null, order: item.order, active: item.active });
      setSampleCertDialogOpen(true);
    }
  };

  const openCreateDialog = () => {
    setEditingItem(null);
    if (activeTab === 'certificates') {
      setCertificateForm({ certificateNumber: '', imageUrl: '', imageFile: null });
      setCertDialogOpen(true);
    } else if (activeTab === 'vlogs') {
      setVlogForm({ title: '', description: '', thumbnail: '', videoUrl: '' });
      setVlogDialogOpen(true);
    } else if (activeTab === 'popups') {
      setPopupForm({ title: '', message: '', imageUrl: '', active: true });
      setPopupDialogOpen(true);
    } else if (activeTab === 'welcome') {
      setWelcomeForm({ title: '', bannerImage: '', activeStatus: false });
      setWelcomeDialogOpen(true);
    } else if (activeTab === 'sample-certificates') {
      setSampleCertForm({ title: '', description: '', imageUrl: '', imageFile: null, order: 0, active: true });
      setSampleCertDialogOpen(true);
    }
  };

  const openDeleteDialog = (type: string, id: string, name: string) => {
    setItemToDelete({ type, id, name });
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;

    setUploading(true);
    try {
      const { type, id } = itemToDelete;
      const res = await fetch(`/api/${type}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` },
      });

      if (res.ok) {
        toast({
          title: 'Deleted Successfully',
          description: `${itemToDelete.name} has been deleted.`,
        });
        setDeleteDialogOpen(false);
        setItemToDelete(null);
        fetchData();
      } else {
        const data = await res.json();
        toast({
          title: 'Delete Failed',
          description: data.error || 'Failed to delete item',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'An error occurred during deletion',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleAddCertificate = async () => {
    setUploading(true);
    try {
      let imageUrl = certificateForm.imageUrl;

      if (certificateForm.imageFile) {
        const formData = new FormData();
        formData.append('file', certificateForm.imageFile);

        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
          },
          body: formData,
        });

        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          imageUrl = uploadData.url;
        } else {
          toast({ title: 'Error', description: 'Failed to upload image', variant: 'destructive' });
          setUploading(false);
          return;
        }
      }

      const url = editingItem ? `/api/certificates/${editingItem.id}` : '/api/certificates';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify({ certificateNumber: certificateForm.certificateNumber, imageUrl }),
      });

      if (res.ok) {
        toast({
          title: editingItem ? 'Updated Successfully' : 'Created Successfully',
          description: `Certificate ${editingItem ? 'updated' : 'created'}.`,
        });
        setCertDialogOpen(false);
        setCertificateForm({ certificateNumber: '', imageUrl: '', imageFile: null });
        setEditingItem(null);
        fetchData();
      } else {
        const data = await res.json();
        toast({ title: 'Error', description: data.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Operation failed', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const handleAddVlog = async () => {
    setUploading(true);
    try {
      const url = editingItem ? `/api/vlogs/${editingItem.id}` : '/api/vlogs';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify(vlogForm),
      });

      if (res.ok) {
        toast({
          title: editingItem ? 'Updated Successfully' : 'Created Successfully',
          description: `Vlog ${editingItem ? 'updated' : 'created'}.`,
        });
        setVlogDialogOpen(false);
        setVlogForm({ title: '', description: '', thumbnail: '', videoUrl: '' });
        setEditingItem(null);
        fetchData();
      } else {
        const data = await res.json();
        toast({ title: 'Error', description: data.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Operation failed', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const handleAddPopup = async () => {
    setUploading(true);
    try {
      const url = editingItem ? `/api/popup/${editingItem.id}` : '/api/popup';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify(popupForm),
      });

      if (res.ok) {
        toast({
          title: editingItem ? 'Updated Successfully' : 'Created Successfully',
          description: `Popup ${editingItem ? 'updated' : 'created'}.`,
        });
        setPopupDialogOpen(false);
        setPopupForm({ title: '', message: '', imageUrl: '', active: true });
        setEditingItem(null);
        fetchData();
      } else {
        const data = await res.json();
        toast({ title: 'Error', description: data.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Operation failed', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const handleAddWelcomeScreen = async () => {
    setUploading(true);
    try {
      const url = editingItem ? `/api/welcome-screen/${editingItem.id}` : '/api/welcome-screen';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify(welcomeForm),
      });

      if (res.ok) {
        toast({
          title: editingItem ? 'Updated Successfully' : 'Created Successfully',
          description: `Welcome Screen ${editingItem ? 'updated' : 'created'}.`,
        });
        setWelcomeDialogOpen(false);
        setWelcomeForm({ title: '', bannerImage: '', activeStatus: false });
        setEditingItem(null);
        fetchData();
      } else {
        const data = await res.json();
        toast({ title: 'Error', description: data.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Operation failed', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const handleAddSampleCertificate = async () => {
    setUploading(true);
    try {
      let imageUrl = sampleCertForm.imageUrl;

      // Handle file upload
      if (sampleCertForm.imageFile) {
        const formData = new FormData();
        formData.append('file', sampleCertForm.imageFile);

        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
          },
          body: formData,
        });

        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          imageUrl = uploadData.url;
        } else {
          toast({ title: 'Error', description: 'Failed to upload image', variant: 'destructive' });
          setUploading(false);
          return;
        }
      } else if (!imageUrl && editingItem) {
        // Keep existing imageUrl if editing and no new file
        imageUrl = editingItem.imageUrl;
      } else if (!imageUrl && !editingItem) {
        toast({ title: 'Error', description: 'Please upload an image', variant: 'destructive' });
        setUploading(false);
        return;
      }

      const url = editingItem ? `/api/sample-certificates/${editingItem.id}` : '/api/sample-certificates';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify({
          title: sampleCertForm.title,
          description: sampleCertForm.description,
          imageUrl,
          order: sampleCertForm.order,
          active: sampleCertForm.active,
        }),
      });

      if (res.ok) {
        toast({
          title: editingItem ? 'Updated Successfully' : 'Created Successfully',
          description: `Sample Certificate ${editingItem ? 'updated' : 'created'}.`,
        });
        setSampleCertDialogOpen(false);
        setSampleCertForm({ title: '', description: '', imageUrl: '', imageFile: null, order: 0, active: true });
        setEditingItem(null);
        fetchData();
      } else {
        const data = await res.json();
        toast({ title: 'Error', description: data.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Operation failed', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const handleBulkUpload = async () => {
    if (!excelFile) {
      toast({ title: 'Error', description: 'Please select an Excel file', variant: 'destructive' });
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', excelFile);

      const res = await fetch('/api/certificates/bulk-upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setBulkUploadResults(data);
        toast({
          title: 'Bulk Upload Complete',
          description: `${data.success} certificates added, ${data.failed} failed`,
        });
        fetchData();
      } else {
        toast({ title: 'Error', description: data.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to upload Excel file', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const stats = [
    { label: 'Certificates', value: certificates.length, icon: ShieldCheck, color: 'bg-primary/10' },
    { label: 'Blogs', value: vlogs.length, icon: Video, color: 'bg-accent/10' },
    { label: 'Active Popups', value: popups.filter(p => p.active).length, icon: Bell, color: 'bg-primary/10' },
    { label: 'Welcome Screens', value: welcomeScreens.filter(w => w.activeStatus).length, icon: Gem, color: 'bg-accent/10' },
    { label: 'Sample Certs', value: sampleCertificates.filter(s => s.active).length, icon: FileText, color: 'bg-primary/10' },
  ];

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center">
        <div className="loader" />
      </div>
    );
  }

  return (
    <div className="bg-background">
      {/* Stats */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="glass-card hover:shadow-premium-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                      <p className="text-3xl font-bold text-primary mt-1">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tab Navigation */}
        <Card className="glass-card mb-8">
          <div className="flex gap-2 p-2 bg-secondary/20 rounded-lg">
            <Button
              variant={activeTab === 'certificates' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('certificates')}
              className="flex-1"
            >
              <ShieldCheck className="w-4 h-4 mr-2" />
              Certificates
            </Button>
            <Button
              variant={activeTab === 'vlogs' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('vlogs')}
              className="flex-1"
            >
              <Video className="w-4 h-4 mr-2" />
              Blogs
            </Button>
            <Button
              variant={activeTab === 'popups' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('popups')}
              className="flex-1"
            >
              <Bell className="w-4 h-4 mr-2" />
              Popups
            </Button>
            <Button
              variant={activeTab === 'welcome' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('welcome')}
              className="flex-1"
            >
              <Gem className="w-4 h-4 mr-2" />
              Welcome Screens
            </Button>
            <Button
              variant={activeTab === 'sample-certificates' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('sample-certificates')}
              className="flex-1"
            >
              <FileText className="w-4 h-4 mr-2" />
              Sample Certs
            </Button>
            <Button
              variant={activeTab === 'reviews' ? 'default' : 'ghost'}
              onClick={() => router.push('/admin/reviews')}
              className="flex-1"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Reviews
            </Button>
          </div>
        </Card>

        {/* Content */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <CardTitle>
                Manage {activeTab === 'certificates' && 'Certificates'}
                {activeTab === 'vlogs' && 'Blogs'}
                {activeTab === 'popups' && 'Popups'}
                {activeTab === 'welcome' && 'Welcome Screens'}
                {activeTab === 'sample-certificates' && 'Sample Certificates'}
              </CardTitle>
              <div className="flex items-center gap-2 flex-wrap">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64 bg-secondary/50 border-primary/20 focus:border-primary/50"
                  />
                </div>
                {/* Add Buttons */}
                <div className="flex gap-2">
                  <Button onClick={openCreateDialog} className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New
                  </Button>
                  <Button onClick={() => setBulkUploadDialogOpen(true)} className="bg-accent text-accent-foreground hover:bg-accent/90" variant="default">
                    <Upload className="w-4 h-4 mr-2" />
                    Bulk Upload via Excel
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {paginatedData.length === 0 ? (
              <div className="text-center py-12">
                <ShieldCheck className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
                <p className="text-lg text-muted-foreground">No items found</p>
                {searchTerm && (
                  <Button variant="link" onClick={() => setSearchTerm('')} className="mt-2">
                    Clear search
                  </Button>
                )}
              </div>
            ) : (
              <>
                {/* Table Header - Sort Controls */}
                <div className="flex items-center justify-between mb-4 p-3 bg-secondary/20 rounded-lg">
                  <span className="text-sm text-muted-foreground">
                    Showing {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} items
                  </span>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Sort by:</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSort('createdAt')}
                        className={sortField === 'createdAt' ? 'bg-primary/10 border-primary/30' : 'border-primary/20'}
                      >
                        Date
                        {sortField === 'createdAt' && (
                          <ChevronRight className={`w-4 h-4 ml-1 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} />
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSort('title')}
                        className={sortField === 'title' ? 'bg-primary/10 border-primary/30' : 'border-primary/20'}
                      >
                        Name
                        {sortField === 'title' && (
                          <ChevronRight className={`w-4 h-4 ml-1 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Data Grid */}
                <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar">
                  <AnimatePresence mode="popLayout">
                    {paginatedData.map((item: any, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="border border-primary/10 rounded-lg p-4 bg-secondary/10 hover:bg-secondary/20 hover:shadow-premium transition-all duration-200"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4 flex-1 min-w-0">
                            {/* Icon/Image */}
                            <div className="flex-shrink-0">
                              {activeTab === 'certificates' && item.imageUrl ? (
                                <img src={item.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover border border-primary/10" />
                              ) : activeTab === 'vlogs' && item.thumbnail ? (
                                <img src={item.thumbnail} alt="" className="w-12 h-12 rounded-lg object-cover border border-primary/10" />
                              ) : activeTab === 'popups' && item.imageUrl ? (
                                <img src={item.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover border border-primary/10" />
                              ) : activeTab === 'welcome' && item.bannerImage ? (
                                <img src={item.bannerImage} alt="" className="w-12 h-12 rounded-lg object-cover border border-primary/10" />
                              ) : activeTab === 'sample-certificates' && item.imageUrl ? (
                                <img src={item.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover border border-primary/10" />
                              ) : (
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/10">
                                  {activeTab === 'certificates' && <ShieldCheck className="w-6 h-6 text-primary" />}
                                  {activeTab === 'vlogs' && <Video className="w-6 h-6 text-primary" />}
                                  {activeTab === 'popups' && <Bell className="w-6 h-6 text-primary" />}
                                  {activeTab === 'welcome' && <Gem className="w-6 h-6 text-primary" />}
                                  {activeTab === 'sample-certificates' && <FileText className="w-6 h-6 text-primary" />}
                                </div>
                              )}
                            </div>
                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-foreground truncate mb-1">
                                {activeTab === 'certificates' && `#${item.certificateNumber}`}
                                {activeTab !== 'certificates' && item.title}
                              </h3>
                              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                                {activeTab === 'certificates' && 'Certificate'}
                                {activeTab === 'vlogs' && item.description}
                                {activeTab === 'popups' && item.message}
                                {activeTab === 'welcome' && item.title}
                                {activeTab === 'sample-certificates' && (item.description || 'Sample Certificate')}
                              </p>
                              <div className="flex items-center gap-2 text-xs">
                                <span className="text-muted-foreground/70">
                                  {new Date(item.createdAt).toLocaleDateString()}
                                </span>
                                {(activeTab === 'popups' || activeTab === 'welcome' || activeTab === 'sample-certificates') && (
                                  <span className={`px-2 py-1 rounded-full ${item.active || item.activeStatus ? 'bg-green-500/20 text-green-700' : 'bg-muted/30 text-muted-foreground'}`}>
                                    {item.active || item.activeStatus ? 'Active' : 'Inactive'}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          {/* Actions */}
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openEditDialog(item)}
                              className="hover:bg-primary/10 hover:text-primary transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openDeleteDialog(
                                activeTab === 'certificates' ? 'certificates' :
                                activeTab === 'vlogs' ? 'vlogs' :
                                activeTab === 'popups' ? 'popup' :
                                activeTab === 'sample-certificates' ? 'sample-certificates' :
                                'welcome-screen',
                                item.id,
                                activeTab === 'certificates' ? `#${item.certificateNumber}` :
                                activeTab !== 'certificates' ? item.title : 'Item'
                              )}
                              className="hover:bg-destructive/10 hover:text-destructive transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-6 pt-4 border-t border-primary/10">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </Button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <Button
                          key={page}
                          variant={currentPage === page ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                          className="w-10"
                        >
                          {page}
                        </Button>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Certificate Create/Edit Dialog */}
      <Dialog open={certDialogOpen} onOpenChange={setCertDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit' : 'Add New'} Certificate</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Certificate Number (5 digits)</label>
              <Input
                value={certificateForm.certificateNumber}
                onChange={(e) => setCertificateForm({ ...certificateForm, certificateNumber: e.target.value })}
                placeholder="12345"
                maxLength={5}
                disabled={editingItem !== null}
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Upload Image</label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => setCertificateForm({ ...certificateForm, imageFile: e.target.files?.[0] || null })}
                disabled={uploading}
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-primary/20" />
              </div>
              <span className="relative flex justify-center text-xs uppercase text-muted-foreground bg-background px-2">
                Or
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Image URL (optional)</label>
              <Input
                value={certificateForm.imageUrl}
                onChange={(e) => setCertificateForm({ ...certificateForm, imageUrl: e.target.value })}
                placeholder="https://example.com/certificate.jpg"
                disabled={uploading}
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <Button
              onClick={handleAddCertificate}
              disabled={uploading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {editingItem ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                <>
                  {editingItem ? 'Update' : 'Add'} Certificate
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bulk Upload Dialog */}
      <Dialog open={bulkUploadDialogOpen} onOpenChange={setBulkUploadDialogOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-background border-primary/20 shadow-premium-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              <div className="flex items-center gap-3">
                <Upload className="w-8 h-8 text-primary" />
                Bulk Upload Certificates from Excel
              </div>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 p-6">
            {/* File Info Card */}
            <div className="bg-secondary/30 border border-primary/10 rounded-lg p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-3">Excel File Format</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-accent font-bold">•</span>
                      <span>Column A: Certificate Number (5 digits)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent font-bold">•</span>
                      <span>Column B: Image URL (optional)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent font-bold">•</span>
                      <span>First row: Header (will be skipped)</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const sample = 'CertificateNumber,ImageUrl\n12345,https://example.com/cert1.jpg\n12346,https://example.com/cert2.jpg\n12347,https://example.com/cert3.jpg';
                      const blob = new Blob([sample], { type: 'text/csv' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'sample_certificates.csv';
                      a.click();
                      toast({
                        title: 'Sample Downloaded',
                        description: 'Use this CSV file as a template for your Excel sheet',
                      });
                    }}
                    className="w-full"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Sample CSV
                  </Button>
                </div>
              </div>
            </div>

            {/* File Upload Area */}
            <div className="border-2 border-dashed border-primary/20 rounded-lg p-8 bg-secondary/10">
              <label className="cursor-pointer block group">
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setExcelFile(file || null);
                  }}
                  disabled={uploading}
                  className="hidden"
                />
                <div className="flex flex-col items-center justify-center py-12 group-hover:bg-primary/5 transition-colors duration-300">
                  {excelFile ? (
                    <>
                      <FileText className="w-12 h-12 text-primary mb-4" />
                      <div className="text-center">
                        <p className="text-lg font-semibold text-primary">{excelFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {(excelFile.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => setExcelFile(null)}
                        disabled={uploading}
                        className="mt-4"
                      >
                        <X className="w-4 h-4" />
                        Clear Selection
                      </Button>
                    </>
                  ) : (
                    <div>
                      <Upload className="w-16 h-16 text-muted-foreground/40 mb-4 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-lg font-medium text-muted-foreground">
                        Drop your Excel/CSV file here or click to browse
                      </p>
                      <p className="text-sm text-muted-foreground/70">
                        Supports .xlsx, .xls, and .csv files
                      </p>
                    </div>
                  )}
                </div>
              </label>
            </div>

            {/* Upload Progress */}
            {uploading && (
              <div className="bg-secondary/30 border border-primary/10 rounded-lg p-6">
                <div className="flex items-center justify-center gap-4">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      Processing Your File...
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Validating certificate numbers, checking for duplicates, and uploading to database...
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Upload Results */}
            {bulkUploadResults && (
              <div className="bg-secondary/30 border border-primary/10 rounded-lg p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Success Card */}
                  <div className="space-y-4">
                    <div className={`p-4 rounded-lg ${
                      bulkUploadResults.success > 0
                        ? 'bg-green-500/10 border-green-500/20'
                        : 'bg-primary/10 border-primary/20'
                    }`}>
                      <div className="flex items-center gap-3 mb-3">
                        <CheckCircle2 className={`w-8 h-8 ${
                          bulkUploadResults.success > 0
                            ? 'text-green-500'
                            : 'text-primary'
                        }`} />
                        <div>
                          <p className="text-2xl font-bold text-primary">
                            {bulkUploadResults.success}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Successfully Added
                          </p>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-5xl font-bold text-primary">
                          {bulkUploadResults.success}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Certificates Imported
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Failed/Errors Card */}
                  <div className="space-y-4">
                    <div className={`p-4 rounded-lg ${
                      bulkUploadResults.failed > 0
                        ? 'bg-red-500/10 border-red-500/20'
                        : 'bg-primary/10 border-primary/20'
                    }`}>
                      <div className="flex items-center gap-3 mb-3">
                        <X className={`w-8 h-8 ${
                          bulkUploadResults.failed > 0
                            ? 'text-red-500'
                            : 'text-primary'
                        }`} />
                        <div>
                          <p className="text-2xl font-bold text-primary">
                            {bulkUploadResults.failed}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Failed / Skipped
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Detailed Errors */}
                    {bulkUploadResults.errors && bulkUploadResults.errors.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm font-semibold text-muted-foreground mb-3">
                          Skipped or Failed Rows:
                        </p>
                        <ul className="max-h-48 overflow-y-auto space-y-2 text-sm">
                          {bulkUploadResults.errors.slice(0, 20).map((error: any, idx: number) => (
                            <li
                              key={idx}
                              className={`p-3 rounded border-l-4 ${
                                error.error.includes('already exists')
                                  ? 'bg-yellow-500/10 border-yellow-500/30'
                                  : 'bg-red-500/10 border-red-500/30'
                              }`}
                            >
                              <div className="flex items-start gap-2">
                                <span className="font-mono text-xs text-muted-foreground">
                                  #{idx + 1}
                                </span>
                                <div className="flex-1">
                                  <p className="font-semibold text-foreground">
                                    {error.certificateNumber || 'Unknown'}
                                  </p>
                                  <p className="text-sm text-destructive">
                                    {error.error}
                                  </p>
                                </div>
                              </div>
                            </li>
                          ))}
                          {bulkUploadResults.errors.length > 20 && (
                            <li className="p-3 text-center text-sm text-muted-foreground">
                              ...and {bulkUploadResults.errors.length - 20} more
                            </li>
                          )}
                        </ul>
                        {bulkUploadResults.errors.length > 20 && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const errorList = bulkUploadResults.errors.map(e => 
                                `${e.certificateNumber}: ${e.error}`
                              ).join('\n');
                              const blob = new Blob([errorList], { type: 'text/plain' });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = 'upload_errors.txt';
                              a.click();
                              toast({
                                title: 'Errors Exported',
                                description: 'Full error list has been downloaded',
                              });
                            }}
                            className="w-full mt-4"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Export All Errors
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-primary/10">
              <Button
                onClick={() => setBulkUploadDialogOpen(false)}
                variant="outline"
                className="flex-1"
              >
                <X className="w-4 h-4 mr-2" />
                Close
              </Button>
              <Button
                onClick={handleBulkUpload}
                disabled={uploading || !excelFile}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Certificates
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Vlog Create/Edit Dialog */}
      <Dialog open={vlogDialogOpen} onOpenChange={setVlogDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit' : 'Add New'} Vlog</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <Input
                value={vlogForm.title}
                onChange={(e) => setVlogForm({ ...vlogForm, title: e.target.value })}
                placeholder="Vlog Title"
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <Textarea
                value={vlogForm.description}
                onChange={(e) => setVlogForm({ ...vlogForm, description: e.target.value })}
                placeholder="Vlog description"
                rows={3}
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Thumbnail URL</label>
              <Input
                value={vlogForm.thumbnail}
                onChange={(e) => setVlogForm({ ...vlogForm, thumbnail: e.target.value })}
                placeholder="https://example.com/thumbnail.jpg"
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Video URL</label>
              <Input
                value={vlogForm.videoUrl}
                onChange={(e) => setVlogForm({ ...vlogForm, videoUrl: e.target.value })}
                placeholder="https://youtube.com/embed/..."
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <Button
              onClick={handleAddVlog}
              disabled={uploading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {editingItem ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                <>
                  {editingItem ? 'Update' : 'Add'} Vlog
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Popup Create/Edit Dialog */}
      <Dialog open={popupDialogOpen} onOpenChange={setPopupDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit' : 'Add New'} Popup</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <Input
                value={popupForm.title}
                onChange={(e) => setPopupForm({ ...popupForm, title: e.target.value })}
                placeholder="Popup Title"
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <Textarea
                value={popupForm.message}
                onChange={(e) => setPopupForm({ ...popupForm, message: e.target.value })}
                placeholder="Popup message"
                rows={3}
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Image URL (optional)</label>
              <Input
                value={popupForm.imageUrl}
                onChange={(e) => setPopupForm({ ...popupForm, imageUrl: e.target.value })}
                placeholder="https://example.com/popup.jpg"
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm font-medium">
                Active
              </label>
              <input
                type="checkbox"
                checked={popupForm.active}
                onChange={(e) => setPopupForm({ ...popupForm, active: e.target.checked })}
                className="w-5 h-5 rounded border-primary/30"
              />
            </div>
            <Button
              onClick={handleAddPopup}
              disabled={uploading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {editingItem ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                <>
                  {editingItem ? 'Update' : 'Add'} Popup
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Welcome Screen Create/Edit Dialog */}
      <Dialog open={welcomeDialogOpen} onOpenChange={setWelcomeDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit' : 'Add New'} Welcome Screen</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <Input
                value={welcomeForm.title}
                onChange={(e) => setWelcomeForm({ ...welcomeForm, title: e.target.value })}
                placeholder="Welcome Title"
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Banner Image URL</label>
              <Input
                value={welcomeForm.bannerImage}
                onChange={(e) => setWelcomeForm({ ...welcomeForm, bannerImage: e.target.value })}
                placeholder="https://example.com/banner.jpg"
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm font-medium">
                Active Status
              </label>
              <input
                type="checkbox"
                checked={welcomeForm.activeStatus}
                onChange={(e) => setWelcomeForm({ ...welcomeForm, activeStatus: e.target.checked })}
                className="w-5 h-5 rounded border-primary/30"
              />
            </div>
            <Button
              onClick={handleAddWelcomeScreen}
              disabled={uploading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {editingItem ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                <>
                  {editingItem ? 'Update' : 'Add'} Welcome Screen
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Sample Certificate Create/Edit Dialog */}
      <Dialog open={sampleCertDialogOpen} onOpenChange={setSampleCertDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit' : 'Add New'} Sample Certificate</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <Input
                value={sampleCertForm.title}
                onChange={(e) => setSampleCertForm({ ...sampleCertForm, title: e.target.value })}
                placeholder="Diamond Certificate"
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description (optional)</label>
              <Textarea
                value={sampleCertForm.description}
                onChange={(e) => setSampleCertForm({ ...sampleCertForm, description: e.target.value })}
                placeholder="Certificate description..."
                rows={3}
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Upload Image</label>
              <div className="flex items-center gap-4">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setSampleCertForm({ ...sampleCertForm, imageFile: e.target.files?.[0] || null })}
                  disabled={uploading}
                  className="bg-secondary/50 border-primary/20 focus:border-primary/50"
                />
                {sampleCertForm.imageFile && (
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <CheckCircle2 className="w-4 h-4" />
                    {sampleCertForm.imageFile.name}
                  </div>
                )}
                {editingItem && !sampleCertForm.imageFile && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Current image: {editingItem.imageUrl.split('/').pop()}</span>
                  </div>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Display Order</label>
              <Input
                type="number"
                value={sampleCertForm.order}
                onChange={(e) => setSampleCertForm({ ...sampleCertForm, order: parseInt(e.target.value) || 0 })}
                placeholder="0"
                className="bg-secondary/50 border-primary/20 focus:border-primary/50"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm font-medium">
                Active Status
              </label>
              <input
                type="checkbox"
                checked={sampleCertForm.active}
                onChange={(e) => setSampleCertForm({ ...sampleCertForm, active: e.target.checked })}
                className="w-5 h-5 rounded border-primary/30"
              />
            </div>
            <Button
              onClick={handleAddSampleCertificate}
              disabled={uploading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {editingItem ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                <>
                  {editingItem ? 'Update' : 'Add'} Sample Certificate
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <strong>{itemToDelete?.name}</strong>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={uploading}>
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
