import { useState } from "react";
import Topbar from "../components/dashboard/Topbar";
import { fetchEquipment, addEquipment } from "@/lib/api/equipment";
import useSupabaseQuery from "@/hooks/useSupabaseQuery";
import { Plus, Wrench, Settings2, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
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

export default function Equipment() {
  const { data: equipmentList, loading, error, refetch } = useSupabaseQuery(fetchEquipment);

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    status: "operational",
    last_service_date: new Date().toISOString().split('T')[0],
  });

  const getStatusConfig = (status) => {
    switch (status) {
      case 'operational':
        return { color: 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10', icon: CheckCircle2, label: 'Operational' };
      case 'maintenance':
        return { color: 'text-amber-500 border-amber-500/30 bg-amber-500/10', icon: Wrench, label: 'Maintenance' };
      case 'out_of_service':
        return { color: 'text-destructive border-destructive/30 bg-destructive/10', icon: AlertTriangle, label: 'Out of Service' };
      default:
        return { color: 'text-muted-foreground border-border bg-white/5', icon: Settings2, label: 'Unknown' };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addEquipment(formData);
      toast.success("Equipment added to inventory!");
      setIsDialogOpen(false);
      setFormData({ name: "", category: "", status: "operational", last_service_date: new Date().toISOString().split('T')[0] });
      refetch();
    } catch (err) {
      toast.error(err.message || "Failed to add equipment");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Topbar title="Equipment Status" subtitle="Monitor operational status and maintenance schedules" />
      
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Facility Inventory</h2>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground">
              <Plus className="mr-2 h-4 w-4" /> Add Equipment
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Register New Equipment</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="grid gap-4 py-4">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm font-medium">Equipment Name</label>
                <Input id="name" required placeholder="e.g. Concept2 Rower" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid gap-2">
                <label htmlFor="category" className="text-sm font-medium">Category</label>
                <Input id="category" required placeholder="e.g. Cardio, Strength" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <label htmlFor="status" className="text-sm font-medium">Status</label>
                  <select
                    id="status"
                    className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                  >
                    <option value="operational">Operational</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="out_of_service">Out of Service</option>
                  </select>
                </div>
                <div className="grid gap-2">
                  <label htmlFor="last_service_date" className="text-sm font-medium">Last Serviced</label>
                  <Input id="last_service_date" type="date" required value={formData.last_service_date} onChange={(e) => setFormData({...formData, last_service_date: e.target.value})} />
                </div>
              </div>
              <DialogFooter className="mt-4">
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Save Equipment"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : error ? (
        <div className="flex h-64 items-center justify-center text-destructive">
          Failed to load equipment: {error.message}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {equipmentList?.map((item) => {
            const config = getStatusConfig(item.status);
            const StatusIcon = config.icon;
            
            return (
              <div key={item.id} className="glass-card flex flex-col justify-between overflow-hidden p-5 transition-all hover:border-primary/30 hover:bg-white/[0.04]">
                <div>
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg leading-tight">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <Badge variant="outline" className={`gap-1.5 ${config.color}`}>
                      <StatusIcon className="h-3 w-3" />
                      {config.label}
                    </Badge>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Last Serviced:</span>
                  <span className="font-mono text-foreground">
                    {item.last_service_date ? new Date(item.last_service_date).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
