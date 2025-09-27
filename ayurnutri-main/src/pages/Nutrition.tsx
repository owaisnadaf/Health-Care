import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import Header from '@/components/Header';
import { supabase } from '@/integrations/supabase/client';
import { Apple, Plus, Target, TrendingUp, Calendar, Search, Utensils } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Food {
  id: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  serving_size: string;
}

interface LoggedFood {
  food: Food;
  quantity: number;
  timestamp: Date;
}

interface NutritionGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export default function Nutrition() {
  const { toast } = useToast();
  const [foods, setFoods] = useState<Food[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loggedFoods, setLoggedFoods] = useState<LoggedFood[]>([]);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState('1');
  const [loading, setLoading] = useState(false);
  const [nutritionGoals] = useState<NutritionGoals>({
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 65,
    fiber: 25,
  });

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const { data, error } = await supabase
        .from('foods')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setFoods(data || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch foods",
        variant: "destructive",
      });
    }
  };

  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    food.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const logFood = () => {
    if (!selectedFood) return;
    
    const newLoggedFood: LoggedFood = {
      food: selectedFood,
      quantity: parseFloat(quantity) || 1,
      timestamp: new Date(),
    };
    
    setLoggedFoods([...loggedFoods, newLoggedFood]);
    setSelectedFood(null);
    setQuantity('1');
    
    toast({
      title: "Food logged!",
      description: `Added ${quantity} serving(s) of ${selectedFood.name}`,
    });
  };

  const calculateTotalNutrition = () => {
    return loggedFoods.reduce((total, loggedFood) => {
      const { food, quantity } = loggedFood;
      return {
        calories: total.calories + (food.calories * quantity),
        protein: total.protein + (food.protein * quantity),
        carbs: total.carbs + (food.carbs * quantity),
        fat: total.fat + (food.fat * quantity),
        fiber: total.fiber + (food.fiber * quantity),
      };
    }, { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
  };

  const totalNutrition = calculateTotalNutrition();

  const getNutritionProgress = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  const removeLoggedFood = (index: number) => {
    setLoggedFoods(loggedFoods.filter((_, i) => i !== index));
    toast({
      title: "Food removed",
      description: "Food entry has been removed from your log",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-earth">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Apple className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Nutrition Tracker</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track your daily nutrition intake with our comprehensive food database. 
            Monitor calories, macronutrients, and achieve your health goals.
          </p>
        </div>

        <Tabs defaultValue="log" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="log" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Log Food
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Progress
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Today's Log
            </TabsTrigger>
          </TabsList>

          <TabsContent value="log" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Food Search */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    Search Foods
                  </CardTitle>
                  <CardDescription>
                    Find foods from our comprehensive database
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="search">Search by name or category</Label>
                    <Input
                      id="search"
                      placeholder="e.g., apple, chicken, vegetables..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  
                  <ScrollArea className="h-64">
                    <div className="space-y-2">
                      {filteredFoods.map((food) => (
                        <div
                          key={food.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            selectedFood?.id === food.id
                              ? 'bg-primary/10 border-primary'
                              : 'hover:bg-accent/50'
                          }`}
                          onClick={() => setSelectedFood(food)}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium">{food.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {food.category} • {food.serving_size}
                              </p>
                              <div className="flex gap-2 mt-1">
                                <Badge variant="secondary" className="text-xs">
                                  {food.calories} cal
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  P:{food.protein}g
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  C:{food.carbs}g
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  F:{food.fat}g
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Log Food */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Log Food
                  </CardTitle>
                  <CardDescription>
                    Add selected food to your daily log
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedFood ? (
                    <>
                      <div className="p-4 bg-accent/20 rounded-lg">
                        <h3 className="font-medium text-lg">{selectedFood.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {selectedFood.category} • {selectedFood.serving_size}
                        </p>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-primary">{selectedFood.calories}</p>
                            <p className="text-xs text-muted-foreground">Calories</p>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Protein:</span>
                              <span>{selectedFood.protein}g</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Carbs:</span>
                              <span>{selectedFood.carbs}g</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Fat:</span>
                              <span>{selectedFood.fat}g</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Fiber:</span>
                              <span>{selectedFood.fiber}g</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="quantity">Servings</Label>
                        <Input
                          id="quantity"
                          type="number"
                          min="0.1"
                          step="0.1"
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          placeholder="1"
                        />
                      </div>

                      <Button onClick={logFood} className="w-full">
                        <Plus className="mr-2 h-4 w-4" />
                        Log Food
                      </Button>
                    </>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Utensils className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>Select a food item to log</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Daily Nutrition Goals
                </CardTitle>
                <CardDescription>
                  Track your progress toward daily nutrition targets
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Calories</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(totalNutrition.calories)} / {nutritionGoals.calories}
                      </span>
                    </div>
                    <Progress value={getNutritionProgress(totalNutrition.calories, nutritionGoals.calories)} />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Protein</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(totalNutrition.protein)}g / {nutritionGoals.protein}g
                      </span>
                    </div>
                    <Progress value={getNutritionProgress(totalNutrition.protein, nutritionGoals.protein)} />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Carbohydrates</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(totalNutrition.carbs)}g / {nutritionGoals.carbs}g
                      </span>
                    </div>
                    <Progress value={getNutritionProgress(totalNutrition.carbs, nutritionGoals.carbs)} />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Fat</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(totalNutrition.fat)}g / {nutritionGoals.fat}g
                      </span>
                    </div>
                    <Progress value={getNutritionProgress(totalNutrition.fat, nutritionGoals.fat)} />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Fiber</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(totalNutrition.fiber)}g / {nutritionGoals.fiber}g
                      </span>
                    </div>
                    <Progress value={getNutritionProgress(totalNutrition.fiber, nutritionGoals.fiber)} />
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-primary">{Math.round(totalNutrition.calories)}</p>
                    <p className="text-sm text-muted-foreground">Total Calories</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-sage">{loggedFoods.length}</p>
                    <p className="text-sm text-muted-foreground">Foods Logged</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-terracotta">
                      {Math.round((totalNutrition.calories / nutritionGoals.calories) * 100)}%
                    </p>
                    <p className="text-sm text-muted-foreground">Goal Progress</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Today's Food Log
                </CardTitle>
                <CardDescription>
                  Review all foods logged today
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loggedFoods.length > 0 ? (
                  <ScrollArea className="h-64">
                    <div className="space-y-3">
                      {loggedFoods.map((loggedFood, index) => (
                        <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium">{loggedFood.food.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {loggedFood.quantity} serving(s) • {loggedFood.timestamp.toLocaleTimeString()}
                            </p>
                            <div className="flex gap-2 mt-1">
                              <Badge variant="secondary" className="text-xs">
                                {Math.round(loggedFood.food.calories * loggedFood.quantity)} cal
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                P:{Math.round(loggedFood.food.protein * loggedFood.quantity)}g
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                C:{Math.round(loggedFood.food.carbs * loggedFood.quantity)}g
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                F:{Math.round(loggedFood.food.fat * loggedFood.quantity)}g
                              </Badge>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeLoggedFood(index)}
                            className="text-destructive hover:text-destructive"
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No foods logged today</p>
                    <p className="text-sm">Start by logging your first meal!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}