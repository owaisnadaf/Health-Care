import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { usePatients } from '@/hooks/usePatients';
import { useAppointments } from '@/hooks/useAppointments'; // ADD THIS IMPORT
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Calendar, 
  FileText, 
  Activity, 
  Plus,
  LogOut,
  Settings,
  Leaf,
  Clock
} from 'lucide-react';
import { useEffect } from 'react';

export default function Dashboard() {
  const { user, signOut, loading } = useAuth();
  const { patients, loadPatients } = usePatients();
  const { appointments, loadAppointments } = useAppointments(); // ADD THIS
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      loadPatients();
      loadAppointments(); // LOAD APPOINTMENTS TOO
    }
  }, [user, loadPatients, loadAppointments]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const handleAddPatient = () => {
    navigate('/patients');
  };

  const handleViewAppointments = () => {
    navigate('/appointments'); // ADD NAVIGATION TO APPOINTMENTS
  };

  const handleScheduleAppointment = () => {
    navigate('/appointments'); // NAVIGATE TO APPOINTMENTS PAGE
  };

  // Calculate today's appointments
  const todayAppointments = appointments.filter(apt => {
    const today = new Date().toISOString().split('T')[0];
    return apt.date === today && apt.status === 'scheduled';
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">AyurVeda Pro</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user.user_metadata?.full_name || user.email}
            </span>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={signOut}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Overview Cards - UPDATE WITH REAL DATA */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{patients.length}</div>
              <p className="text-xs text-muted-foreground">
                Active patient records
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayAppointments.length}</div> {/* REAL DATA */}
              <p className="text-xs text-muted-foreground">
                Scheduled for today
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Diet Plans</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">
                Currently active plans
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Progress Reports</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">
                Due for review
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="patients" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="patients">Patients</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger> {/* ADDED TAB */}
            <TabsTrigger value="diet-plans">Diet Plans</TabsTrigger>
            <TabsTrigger value="assessments">Assessments</TabsTrigger>
          </TabsList>

          <TabsContent value="patients" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Patient Management</h2>
                <p className="text-muted-foreground">
                  Manage your patient records and dosha assessments
                </p>
              </div>
              <Button onClick={handleAddPatient}>
                <Plus className="mr-2 h-4 w-4" />
                Add Patient
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Patient Records</CardTitle>
                <CardDescription>
                  View and manage all your patient information
                </CardDescription>
              </CardHeader>
              <CardContent>
                {patients.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No patients added yet</p>
                    <p className="text-sm mb-4">Start by adding your first patient</p>
                    <Button onClick={handleAddPatient}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add First Patient
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      You have {patients.length} patient(s). Click "Add Patient" to create more.
                    </p>
                    <Button onClick={handleAddPatient} variant="outline">
                      View All Patients
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* NEW APPOINTMENTS TAB CONTENT */}
          <TabsContent value="appointments" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Appointment Schedule</h2>
                <p className="text-muted-foreground">
                  Manage and track your patient appointments
                </p>
              </div>
              <Button onClick={handleScheduleAppointment}>
                <Plus className="mr-2 h-4 w-4" />
                Schedule Appointment
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Today's Appointments</CardTitle>
                <CardDescription>
                  Your scheduled appointments for today
                </CardDescription>
              </CardHeader>
              <CardContent>
                {todayAppointments.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No appointments today</p>
                    <p className="text-sm mb-4">Schedule appointments for your patients</p>
                    <Button onClick={handleScheduleAppointment}>
                      <Plus className="mr-2 h-4 w-4" />
                      Schedule Appointment
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      {todayAppointments.map((appointment) => (
                        <div key={appointment._id} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                          <div>
                            <p className="font-medium">{appointment.patientName}</p>
                            <p className="text-sm text-muted-foreground">
                              {appointment.type.replace('-', ' ')} • {appointment.startTime}
                            </p>
                          </div>
                          <Badge variant="outline" className="capitalize">
                            {appointment.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                    <Button onClick={handleViewAppointments} variant="outline" className="w-full">
                      View All Appointments
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="diet-plans" className="space-y-6">
            {/* ... existing diet plans content ... */}
          </TabsContent>

          <TabsContent value="assessments" className="space-y-6">
            {/* ... existing assessments content ... */}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}