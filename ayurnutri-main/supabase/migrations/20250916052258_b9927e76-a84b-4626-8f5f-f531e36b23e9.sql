-- Create user profiles table for practitioners
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  practice_name TEXT,
  license_number TEXT,
  specialization TEXT,
  phone TEXT,
  address TEXT,
  bio TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create patients table
CREATE TABLE public.patients (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  practitioner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  date_of_birth DATE,
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  height_cm INTEGER,
  weight_kg NUMERIC(5,2),
  blood_type TEXT,
  medical_history TEXT,
  allergies TEXT,
  current_medications TEXT,
  primary_dosha TEXT CHECK (primary_dosha IN ('vata', 'pitta', 'kapha')),
  secondary_dosha TEXT CHECK (secondary_dosha IN ('vata', 'pitta', 'kapha')),
  dosha_assessment_date DATE,
  lifestyle_notes TEXT,
  dietary_preferences TEXT,
  activity_level TEXT CHECK (activity_level IN ('sedentary', 'light', 'moderate', 'active', 'very_active')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create appointments table
CREATE TABLE public.appointments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  practitioner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  patient_id UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  appointment_date TIMESTAMP WITH TIME ZONE NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  appointment_type TEXT CHECK (appointment_type IN ('consultation', 'follow_up', 'assessment', 'diet_planning')),
  status TEXT CHECK (status IN ('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show')) DEFAULT 'scheduled',
  notes TEXT,
  consultation_fee NUMERIC(10,2),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create diet plans table
CREATE TABLE public.diet_plans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  practitioner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  patient_id UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  plan_name TEXT NOT NULL,
  description TEXT,
  primary_dosha TEXT CHECK (primary_dosha IN ('vata', 'pitta', 'kapha')),
  duration_days INTEGER,
  start_date DATE,
  end_date DATE,
  goals TEXT,
  restrictions TEXT,
  guidelines TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create meal plans table
CREATE TABLE public.meal_plans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  diet_plan_id UUID NOT NULL REFERENCES public.diet_plans(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  meal_type TEXT CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack', 'tea')) NOT NULL,
  meal_name TEXT NOT NULL,
  ingredients TEXT,
  preparation_method TEXT,
  timing TEXT,
  quantity TEXT,
  calories INTEGER,
  ayurvedic_properties TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create patient assessments table
CREATE TABLE public.patient_assessments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  practitioner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  patient_id UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  assessment_date DATE NOT NULL,
  pulse_reading TEXT,
  tongue_examination TEXT,
  skin_condition TEXT,
  energy_levels INTEGER CHECK (energy_levels BETWEEN 1 AND 10),
  sleep_quality INTEGER CHECK (sleep_quality BETWEEN 1 AND 10),
  digestion_quality INTEGER CHECK (digestion_quality BETWEEN 1 AND 10),
  stress_levels INTEGER CHECK (stress_levels BETWEEN 1 AND 10),
  current_symptoms TEXT,
  dosha_balance_notes TEXT,
  recommendations TEXT,
  next_assessment_date DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create progress tracking table
CREATE TABLE public.progress_tracking (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  diet_plan_id UUID REFERENCES public.diet_plans(id) ON DELETE SET NULL,
  tracking_date DATE NOT NULL,
  weight_kg NUMERIC(5,2),
  body_fat_percentage NUMERIC(4,1),
  energy_levels INTEGER CHECK (energy_levels BETWEEN 1 AND 10),
  sleep_hours NUMERIC(3,1),
  stress_levels INTEGER CHECK (stress_levels BETWEEN 1 AND 10),
  digestion_score INTEGER CHECK (digestion_score BETWEEN 1 AND 10),
  symptom_severity INTEGER CHECK (symptom_severity BETWEEN 1 AND 10),
  adherence_percentage INTEGER CHECK (adherence_percentage BETWEEN 0 AND 100),
  notes TEXT,
  photos TEXT[], -- Array of photo URLs
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diet_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.patient_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress_tracking ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for patients
CREATE POLICY "Practitioners can view their own patients" ON public.patients
  FOR SELECT USING (practitioner_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Practitioners can insert their own patients" ON public.patients
  FOR INSERT WITH CHECK (practitioner_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Practitioners can update their own patients" ON public.patients
  FOR UPDATE USING (practitioner_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Practitioners can delete their own patients" ON public.patients
  FOR DELETE USING (practitioner_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for appointments
CREATE POLICY "Practitioners can manage their own appointments" ON public.appointments
  FOR ALL USING (practitioner_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for diet plans
CREATE POLICY "Practitioners can manage their own diet plans" ON public.diet_plans
  FOR ALL USING (practitioner_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for meal plans
CREATE POLICY "Practitioners can manage meal plans for their diet plans" ON public.meal_plans
  FOR ALL USING (diet_plan_id IN (
    SELECT dp.id FROM public.diet_plans dp 
    JOIN public.profiles p ON dp.practitioner_id = p.id 
    WHERE p.user_id = auth.uid()
  ));

-- Create RLS policies for patient assessments
CREATE POLICY "Practitioners can manage their own patient assessments" ON public.patient_assessments
  FOR ALL USING (practitioner_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for progress tracking
CREATE POLICY "Practitioners can view progress for their patients" ON public.progress_tracking
  FOR ALL USING (patient_id IN (
    SELECT pt.id FROM public.patients pt 
    JOIN public.profiles p ON pt.practitioner_id = p.id 
    WHERE p.user_id = auth.uid()
  ));

-- Create function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    NEW.email
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for automatic profile creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create updated_at triggers for all tables
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_patients_updated_at
  BEFORE UPDATE ON public.patients
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at
  BEFORE UPDATE ON public.appointments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_diet_plans_updated_at
  BEFORE UPDATE ON public.diet_plans
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_patient_assessments_updated_at
  BEFORE UPDATE ON public.patient_assessments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_patients_practitioner_id ON public.patients(practitioner_id);
CREATE INDEX idx_appointments_practitioner_id ON public.appointments(practitioner_id);
CREATE INDEX idx_appointments_patient_id ON public.appointments(patient_id);
CREATE INDEX idx_appointments_date ON public.appointments(appointment_date);
CREATE INDEX idx_diet_plans_practitioner_id ON public.diet_plans(practitioner_id);
CREATE INDEX idx_diet_plans_patient_id ON public.diet_plans(patient_id);
CREATE INDEX idx_meal_plans_diet_plan_id ON public.meal_plans(diet_plan_id);
CREATE INDEX idx_patient_assessments_practitioner_id ON public.patient_assessments(practitioner_id);
CREATE INDEX idx_patient_assessments_patient_id ON public.patient_assessments(patient_id);
CREATE INDEX idx_progress_tracking_patient_id ON public.progress_tracking(patient_id);
CREATE INDEX idx_progress_tracking_date ON public.progress_tracking(tracking_date);