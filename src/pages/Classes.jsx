import { useState } from "react";
import Topbar from "../components/dashboard/Topbar";
import { fetchTodayClasses, addClass } from "@/lib/api/classes";
import useSupabaseQuery from "@/hooks/useSupabaseQuery";
import { Plus, Clock, Users, Flame, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";

export default function Classes() {
  const { user } = useAuth();
  const isCustomer = user?.user_metadata?.role === 'customer';
  
  const { data: classes, loading, error, refetch } = useSupabaseQuery(fetchTodayClasses);

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    coach_name: "",
    time: "",
    capacity: 20,
    is_hot: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addClass({
        ...formData,
        booked: 0
      });
      toast.success("Class scheduled successfully!");
      setIsDialogOpen(false);
      setFormData({ name: "", coach_name: "", time: "", capacity: 20, is_hot: false });
      refetch();
    } catch (err) {
      toast.error(err.message || "Failed to schedule class");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBook = (clsName) => {
    toast.success(`You have successfully booked ${clsName}!`);
  };

  return (
    <>
      <Topbar title="Class Schedule" subtitle={isCustomer ? "Book your upcoming training sessions" : "Manage training sessions, instructors, and capacity"} />
      
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Upcoming Sessions</h2>
        
        {!isCustomer && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground">
                <Plus className="mr-2 h-4 w-4" /> Schedule Class
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Schedule New Class</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label htmlFor="name" className="text-sm font-medium">Class Name</label>
                  <Input id="name" required placeholder="e.g. HIIT Power" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="coach_name" className="text-sm font-medium">Instructor</label>
                  <Input id="coach_name" required value={formData.coach_name} onChange={(e) => setFormData({...formData, coach_name: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <label htmlFor="time" className="text-sm font-medium">Time</label>
                    <Input id="time" type="time" required value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="capacity" className="text-sm font-medium">Capacity</label>
                    <Input id="capacity" type="number" min="1" max="100" required value={formData.capacity} onChange={(e) => setFormData({...formData, capacity: parseInt(e.target.value)})} />
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <input 
                    type="checkbox" 
                    id="is_hot" 
                    className="h-4 w-4 rounded border-border bg-transparent"
                    checked={formData.is_hot} 
                    onChange={(e) => setFormData({...formData, is_hot: e.target.checked})} 
                  />
                  <label htmlFor="is_hot" className="text-sm font-medium text-orange-500 flex items-center gap-1">
                    <Flame className="h-4 w-4" /> Flag as HOT (Popular)
                  </label>
                </div>
                <DialogFooter className="mt-4">
                  <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Schedule Class"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : error ? (
        <div className="flex h-64 items-center justify-center text-destructive">
          Failed to load classes: {error.message}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {classes?.map((cls) => {
            const isFull = cls.booked >= cls.capacity;
            const fillPercentage = Math.min(100, Math.round((cls.booked / cls.capacity) * 100));
            
            return (
              <div key={cls.id} className="glass-card flex flex-col justify-between overflow-hidden p-5 transition-all hover:border-primary/30 hover:bg-white/[0.04]">
                <div>
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg leading-tight">{cls.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{cls.coach_name}</p>
                    </div>
                    {cls.is_hot && (
                      <Badge variant="outline" className="border-orange-500/30 text-orange-500 bg-orange-500/10">
                        <Flame className="mr-1 h-3 w-3" /> HOT
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      <span>{cls.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-4 w-4" />
                      <span>{cls.booked} / {cls.capacity}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className={isFull ? "text-destructive font-semibold" : "text-muted-foreground"}>
                      {isFull ? "Class Full" : "Available"}
                    </span>
                    <span className="font-mono">{fillPercentage}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5 mb-4">
                    <div 
                      className={`h-full rounded-full ${isFull ? 'bg-destructive' : 'bg-primary'}`} 
                      style={{ width: `${fillPercentage}%` }}
                    />
                  </div>
                  {isCustomer && (
                    <Button 
                      className="w-full bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground" 
                      disabled={isFull}
                      onClick={() => handleBook(cls.name)}
                    >
                      {isFull ? "Waitlist" : "Book Class"}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
