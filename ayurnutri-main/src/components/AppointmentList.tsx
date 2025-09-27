import { useState, useEffect } from 'react';
import { useAppointments } from '@/hooks/useAppointments';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, User, Search, Plus, Edit, Trash2, Calendar as CalendarIcon } from 'lucide-react';
import { AppointmentForm } from './AppointmentForm';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { format, parseISO, isToday, isTomorrow, isThisWeek } from 'date-fns';

const AppointmentList = () => {
  const { appointments, loading, loadAppointments, deleteAppointment } = useAppointments();
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<any>(null);
  const [view, setView] = useState<'list' | 'calendar'>('list');

  useEffect(() => {
    loadAppointments();
  }, []);

  const filteredAppointments = appointments.filter(appointment =>
    appointment.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.notes?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'confirmed': return 'bg-green-100 text-green-800 border-green-300';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-300';
      case 'no-show': return 'bg-orange-100 text-orange-800 border-orange-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'follow-up': return 'bg-indigo-100 text-indigo-800 border-indigo-300';
      case 'assessment': return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'panchakarma': return 'bg-amber-100 text-amber-800 border-amber-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const handleEdit = (appointment: any) => {
    setEditingAppointment(appointment);
    setShowForm(true);
  };

  const handleDelete = async (appointment: any) => {
    if (confirm(`Are you sure you want to cancel the appointment with ${appointment.patientName}?`)) {
      await deleteAppointment(appointment._id);
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingAppointment(null);
    loadAppointments();
  };

  const groupAppointmentsByDate = () => {
    const grouped: { [key: string]: any[] } = {};
    
    filteredAppointments.forEach(appointment => {
      const date = appointment.date;
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(appointment);
    });

    // Sort dates
    return Object.keys(grouped)
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
      .reduce((acc, date) => {
        acc[date] = grouped[date].sort((a, b) => a.startTime.localeCompare(b.startTime));
        return acc;
      }, {} as { [key: string]: any[] });
  };

  const groupedAppointments = groupAppointmentsByDate();

  const getDateDisplay = (dateString: string) => {
    const date = parseISO(dateString);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    if (isThisWeek(date)) return format(date, 'EEEE');
    return format(date, 'MMMM d, yyyy');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Appointment Schedule</h2>
          <p className="text-muted-foreground">
            Manage and track your patient appointments
          </p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Schedule Appointment
        </Button>
      </div>

      {/* View Toggle */}
      <Tabs value={view} onValueChange={(v: any) => setView(v)} className="space-y-4">
        <TabsList>
          <TabsTrigger value="list">
            <CalendarIcon className="mr-2 h-4 w-4" />
            List View
          </TabsTrigger>
          <TabsTrigger value="calendar">
            <Calendar className="mr-2 h-4 w-4" />
            Calendar View
          </TabsTrigger>
        </TabsList>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search appointments by patient name, type, or notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <TabsContent value="list" className="space-y-6">
          {/* Appointments List */}
          {Object.keys(groupedAppointments).length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  {appointments.length === 0 ? 'No appointments scheduled' : 'No appointments found'}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {appointments.length === 0 
                    ? 'Schedule your first appointment to get started'
                    : 'Try adjusting your search terms'
                  }
                </p>
                {appointments.length === 0 && (
                  <Button onClick={() => setShowForm(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Schedule First Appointment
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedAppointments).map(([date, dateAppointments]) => (
                <div key={date} className="space-y-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    {getDateDisplay(date)}
                  </h3>
                  <div className="grid gap-4">
                    {dateAppointments.map((appointment) => (
                      <Card key={appointment._id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-3">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">{appointment.patientName}</span>
                                <Badge variant="outline" className={getTypeColor(appointment.type)}>
                                  {appointment.type.replace('-', ' ')}
                                </Badge>
                              </div>
                              
                              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>
                                  {appointment.startTime} - {appointment.endTime} 
                                  ({appointment.duration} min)
                                </span>
                              </div>
                              
                              {appointment.notes && (
                                <p className="text-sm text-muted-foreground line-clamp-1">
                                  {appointment.notes}
                                </p>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-2 ml-4">
                              <Badge variant="outline" className={getStatusColor(appointment.status)}>
                                {appointment.status}
                              </Badge>
                              <div className="flex gap-1">
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => handleEdit(appointment)}
                                >
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  className="text-destructive hover:text-destructive"
                                  onClick={() => handleDelete(appointment)}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="calendar">
          <Card>
            <CardHeader>
              <CardTitle>Calendar View</CardTitle>
              <CardDescription>
                Calendar view coming soon - currently showing list view
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Calendar view under development</p>
                <p className="text-sm">Switch to list view to manage appointments</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Appointment Form Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingAppointment ? 'Edit Appointment' : 'Schedule New Appointment'}
            </DialogTitle>
            <DialogDescription>
              {editingAppointment 
                ? `Update appointment with ${editingAppointment.patientName}`
                : 'Fill in the details to schedule a new appointment'
              }
            </DialogDescription>
          </DialogHeader>
          <AppointmentForm
            appointment={editingAppointment || undefined}
            onSuccess={handleFormSuccess}
            onCancel={() => {
              setShowForm(false);
              setEditingAppointment(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AppointmentList;