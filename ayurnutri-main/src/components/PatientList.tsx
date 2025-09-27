import { useState, useEffect } from 'react';
import { Patient } from '@/types/patient';
import { usePatients } from '@/hooks/usePatients';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Users, Plus, Edit, Trash2, User } from 'lucide-react';
import { PatientForm } from './PatientForm';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const PatientList = () => {
  const { patients, loading, loadPatients, deletePatient } = usePatients();
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  useEffect(() => {
    loadPatients();
  }, []);

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.primaryDosha.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.contact.includes(searchQuery)
  );

  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case 'Vata': return 'bg-sage-light text-sage border-sage';
      case 'Pitta': return 'bg-saffron-light text-saffron border-saffron';
      case 'Kapha': return 'bg-terracotta-light text-terracotta border-terracotta';
      case 'Tridoshic': return 'bg-purple-100 text-purple-800 border-purple-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient);
    setShowForm(true);
  };

  const handleDelete = async (patient: Patient) => {
    if (confirm(`Are you sure you want to delete ${patient.name}?`)) {
      await deletePatient(patient._id);
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingPatient(null);
    loadPatients();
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
          <h2 className="text-2xl font-bold">Patient Management</h2>
          <p className="text-muted-foreground">
            Manage your patient records and dosha assessments
          </p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Patient
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search patients by name, dosha, or contact..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Patient Cards Grid */}
      {filteredPatients.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-8 text-center">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {patients.length === 0 ? 'No patients added yet' : 'No patients found'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {patients.length === 0 
                ? 'Start by adding your first patient to begin tracking their Ayurvedic health journey'
                : 'Try adjusting your search terms'
              }
            </p>
            {patients.length === 0 && (
              <Button onClick={() => setShowForm(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add First Patient
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPatients.map((patient) => (
            <Card key={patient._id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{patient.name}</CardTitle>
                      <CardDescription>
                        {patient.age} years • {patient.gender}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className={getDoshaColor(patient.primaryDosha)}>
                    {patient.primaryDosha}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Contact:</span>
                    <span>{patient.contact}</span>
                  </div>
                  {patient.email && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Email:</span>
                      <span>{patient.email}</span>
                    </div>
                  )}
                  {patient.secondaryDosha && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Secondary Dosha:</span>
                      <Badge variant="outline" className="text-xs">
                        {patient.secondaryDosha}
                      </Badge>
                    </div>
                  )}
                  {patient.healthConcerns.length > 0 && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">Health Concerns: </span>
                      <span className="line-clamp-1">
                        {patient.healthConcerns.join(', ')}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleEdit(patient)}
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(patient)}
                  >
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Patient Form Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingPatient ? 'Edit Patient' : 'Add New Patient'}
            </DialogTitle>
            <DialogDescription>
              {editingPatient 
                ? `Update ${editingPatient.name}'s information`
                : 'Fill in the patient details to create a new record'
              }
            </DialogDescription>
          </DialogHeader>
          <PatientForm
            patient={editingPatient || undefined}
            onSuccess={handleFormSuccess}
            onCancel={() => {
              setShowForm(false);
              setEditingPatient(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PatientList;