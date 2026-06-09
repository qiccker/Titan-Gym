import { useState, useEffect } from "react";
import { Plus, Package, ShoppingCart, Loader2, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Topbar from "../components/dashboard/Topbar";
import { useAuth } from "@/contexts/AuthContext";
import { storeApi } from "@/lib/api/store";
import { toast } from "sonner";

export default function Store() {
  const { user } = useAuth();
  const isCustomer = user?.user_metadata?.role === 'customer';
  
  const [supplements, setSupplements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    fetchSupplements();
  }, []);

  const fetchSupplements = async () => {
    try {
      const data = await storeApi.getSupplements();
      setSupplements(data);
    } catch (error) {
      toast.error("Failed to load store items");
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = async (item) => {
    setActionLoading(item.id);
    try {
      await storeApi.buySupplement(item.id, 1);
      toast.success(`Successfully purchased ${item.name}!`);
      fetchSupplements();
    } catch (error) {
      toast.error(error.message || "Purchase failed");
    } finally {
      setActionLoading(null);
    }
  };

  const handleRestock = async (item) => {
    setActionLoading(`restock-${item.id}`);
    try {
      await storeApi.updateSupplement(item.id, { stock: item.stock + 10 });
      toast.success(`Restocked ${item.name}!`);
      fetchSupplements();
    } catch (error) {
      toast.error("Restock failed");
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <>
        <Topbar title="Supplements Store" subtitle="Loading inventory..." />
        <div className="flex h-[400px] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </>
    );
  }

  // Customer View
  if (isCustomer) {
    return (
      <>
        <Topbar title="Supplements Store" subtitle="Fuel your workout with our premium supplements" />
        
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
          {supplements.map((item) => (
            <div key={item.id} className="glass-card flex flex-col overflow-hidden transition-all hover:translate-y-[-4px] hover:shadow-xl border-white/10">
              <div className="relative h-48 w-full bg-white/5">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover opacity-80 mix-blend-screen" />
                <div className="absolute top-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                  {item.category}
                </div>
              </div>
              
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold truncate">{item.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2 min-h-[40px]">{item.description}</p>
                
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-extrabold text-white">${item.price}</span>
                  <span className={`text-xs font-medium ${item.stock > 0 ? 'text-emerald-400' : 'text-destructive'}`}>
                    {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                
                <Button 
                  onClick={() => handleBuy(item)}
                  disabled={item.stock === 0 || actionLoading === item.id}
                  className="mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {actionLoading === item.id ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <ShoppingCart className="mr-2 h-4 w-4" />
                  )}
                  {item.stock > 0 ? 'Buy Now' : 'Sold Out'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  // Admin View
  return (
    <>
      <Topbar 
        title="Store Inventory" 
        subtitle="Manage supplements and track stock levels" 
      >
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </Topbar>

      <div className="glass-card overflow-hidden border-white/10 mt-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Stock</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {supplements.map((item) => (
                <tr key={item.id} className="transition-colors hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-lg bg-white/5">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover mix-blend-screen opacity-80" />
                      </div>
                      <div className="font-medium text-white">{item.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{item.category}</td>
                  <td className="px-6 py-4 font-medium text-white">${item.price}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${item.stock > 10 ? 'bg-emerald-500' : item.stock > 0 ? 'bg-amber-500' : 'bg-destructive'}`} />
                      <span className={item.stock === 0 ? 'text-destructive font-medium' : 'text-muted-foreground'}>
                        {item.stock} units
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleRestock(item)}
                        disabled={actionLoading === `restock-${item.id}`}
                        className="h-8 border-white/10 hover:bg-white/10"
                      >
                        {actionLoading === `restock-${item.id}` ? <Loader2 className="h-4 w-4 animate-spin" /> : <Package className="mr-2 h-3 w-3" />}
                        Restock +10
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
