import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, TrendingUp, User, Leaf, BarChart3 } from "lucide-react";

const DashboardPreview = () => {
  return (
    <section className="py-20 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Your Practice at a Glance
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Intuitive dashboard designed for Ayurvedic practitioners to manage patients, 
            track progress, and create personalized treatment plans.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="bg-card rounded-2xl shadow-natural border border-border overflow-hidden">
            <div className="p-6 border-b border-border bg-gradient-warm">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-foreground">Practice Dashboard</h3>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="bg-sage-light text-sage">
                    <Leaf className="w-3 h-3 mr-1" />
                    Active Session
                  </Badge>
                  <Button size="sm" className="bg-gradient-primary">New Patient</Button>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-l-4 border-l-saffron">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <User className="h-5 w-5 text-saffron" />
                      Today's Patients
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">8</div>
                    <p className="text-sm text-muted-foreground">3 new consultations</p>
                  </CardContent>
                </Card>
                
                <Card className="border-l-4 border-l-sage">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-sage" />
                      Diet Plans
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">24</div>
                    <p className="text-sm text-muted-foreground">Active this month</p>
                  </CardContent>
                </Card>
                
                <Card className="border-l-4 border-l-terracotta">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-terracotta" />
                      Success Rate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">94%</div>
                    <p className="text-sm text-muted-foreground">Patient improvement</p>
                  </CardContent>
                </Card>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Upcoming Appointments
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center p-3 rounded-lg bg-muted">
                      <div>
                        <p className="font-medium">Priya Sharma</p>
                        <p className="text-sm text-muted-foreground">Pitta Constitution Review</p>
                      </div>
                      <Badge variant="outline" className="text-saffron border-saffron">10:30 AM</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-lg bg-muted">
                      <div>
                        <p className="font-medium">Raj Patel</p>
                        <p className="text-sm text-muted-foreground">Initial Dosha Assessment</p>
                      </div>
                      <Badge variant="outline" className="text-sage border-sage">2:00 PM</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-lg bg-muted">
                      <div>
                        <p className="font-medium">Maya Singh</p>
                        <p className="text-sm text-muted-foreground">Seasonal Diet Adjustment</p>
                      </div>
                      <Badge variant="outline" className="text-terracotta border-terracotta">4:30 PM</Badge>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Dosha Distribution</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Vata Dominant</span>
                        <span>35%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-sage h-2 rounded-full" style={{width: '35%'}}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Pitta Dominant</span>
                        <span>42%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-saffron h-2 rounded-full" style={{width: '42%'}}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Kapha Dominant</span>
                        <span>23%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-terracotta h-2 rounded-full" style={{width: '23%'}}></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;