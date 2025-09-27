import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { usePatients } from '@/hooks/usePatients';
import { Patient } from '@/types/patient';

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z.number().min(0).max(120, "Age must be between 0 and 120"),
  gender: z.enum(['male', 'female', 'other']),
  contact: z.string().min(10, "Contact number must be at least 10 digits"),
  email: z.string().email("Invalid email address").optional().or(z.literal('')),
  address: z.string().optional(),
  primaryDosha: z.enum(['Vata', 'Pitta', 'Kapha', 'Tridoshic']),
  secondaryDosha: z.enum(['Vata', 'Pitta', 'Kapha', 'none']).optional(), // FIXED: Added 'none'
  healthConcerns: z.string().optional(),
  allergies: z.string().optional(),
  medications: z.string().optional(),
});

interface PatientFormProps {
  patient?: Patient;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export const PatientForm = ({ patient, onSuccess, onCancel }: PatientFormProps) => {
  const [loading, setLoading] = useState(false);
  const { createPatient, updatePatient } = usePatients();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: patient?.name || "",
      age: patient?.age || undefined,
      gender: patient?.gender || undefined,
      contact: patient?.contact || "",
      email: patient?.email || "",
      address: patient?.address || "",
      primaryDosha: patient?.primaryDosha || undefined,
      secondaryDosha: patient?.secondaryDosha || "none", // FIXED: Default to "none"
      healthConcerns: patient?.healthConcerns?.join(', ') || "",
      allergies: patient?.allergies?.join(', ') || "",
      medications: patient?.medications?.join(', ') || "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      const patientData = {
        ...values,
        age: Number(values.age),
        email: values.email || undefined,
        address: values.address || undefined,
        secondaryDosha: values.secondaryDosha === 'none' ? undefined : values.secondaryDosha, // FIXED: Handle "none"
        healthConcerns: values.healthConcerns ? values.healthConcerns.split(',').map(s => s.trim()).filter(Boolean) : [],
        allergies: values.allergies ? values.allergies.split(',').map(s => s.trim()).filter(Boolean) : [],
        medications: values.medications ? values.medications.split(',').map(s => s.trim()).filter(Boolean) : [],
      };

      if (patient) {
        await updatePatient(patient._id, patientData);
      } else {
        await createPatient(patientData);
      }

      onSuccess?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name Field */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name *</FormLabel>
                <FormControl>
                  <Input placeholder="Enter patient's full name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Age Field */}
          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Age *</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    placeholder="Age" 
                    value={field.value || ''}
                    onChange={e => field.onChange(e.target.value === '' ? undefined : parseInt(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Gender Field */}
          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gender *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Contact Field */}
          <FormField
            control={form.control}
            name="contact"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Number *</FormLabel>
                <FormControl>
                  <Input placeholder="+91 9876543210" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email Field */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="patient@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Primary Dosha Field */}
          <FormField
            control={form.control}
            name="primaryDosha"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Primary Dosha *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select primary dosha" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Vata">Vata</SelectItem>
                    <SelectItem value="Pitta">Pitta</SelectItem>
                    <SelectItem value="Kapha">Kapha</SelectItem>
                    <SelectItem value="Tridoshic">Tridoshic (Balanced)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Secondary Dosha Field - FIXED */}
          <FormField
            control={form.control}
            name="secondaryDosha"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Secondary Dosha</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select secondary dosha" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem> {/* FIXED: Changed from "" to "none" */}
                    <SelectItem value="Vata">Vata</SelectItem>
                    <SelectItem value="Pitta">Pitta</SelectItem>
                    <SelectItem value="Kapha">Kapha</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Address Field */}
        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Input placeholder="Enter patient's address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Health Concerns Field */}
        <FormField
          control={form.control}
          name="healthConcerns"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Health Concerns</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Enter health concerns separated by commas" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Allergies Field */}
        <FormField
          control={form.control}
          name="allergies"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Allergies</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Enter allergies separated by commas" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Medications Field */}
        <FormField
          control={form.control}
          name="medications"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Medications</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Enter medications separated by commas" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-4 justify-end">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
              Cancel
            </Button>
          )}
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : patient ? "Update Patient" : "Create Patient"}
          </Button>
        </div>
      </form>
    </Form>
  );
};