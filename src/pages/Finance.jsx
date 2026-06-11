import { useState } from "react";
import Topbar from "../components/dashboard/Topbar";
import { fetchBilling, addBilling } from "@/lib/api/finance";
import useSupabaseQuery from "@/hooks/useSupabaseQuery";
import { Download, CreditCard, DollarSign, Loader2 } from "lucide-react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Finance() {
  const { data: billingRecords, loading, error, refetch } = useSupabaseQuery(fetchBilling);

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    member_name: "",
    member_id: "",
    amount: "",
    due_date: new Date().toISOString().split('T')[0],
    status: "paid",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addBilling({
        ...formData,
        amount: parseFloat(formData.amount)
      });
      toast.success("Payment processed successfully!");
      setIsDialogOpen(false);
      setFormData({ member_name: "", member_id: "", amount: "", due_date: new Date().toISOString().split('T')[0], status: "paid" });
      refetch();
    } catch (err) {
      toast.error(err.message || "Failed to process payment");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Topbar title="Billing & Finance" subtitle="Track revenue, plan tiers, and member invoices" />
      
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Recent Invoices</h2>
        <div className="flex gap-3">
          <Button variant="outline" className="border-border bg-white/[0.02]" onClick={() => toast.info("Export CSV functionality coming soon!")}>
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground">
                <CreditCard className="mr-2 h-4 w-4" /> Process Payment
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Process Payment</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <label htmlFor="member_name" className="text-sm font-medium">Member Name</label>
                    <Input id="member_name" required value={formData.member_name} onChange={(e) => setFormData({...formData, member_name: e.target.value})} />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="member_id" className="text-sm font-medium">Member ID</label>
                    <Input id="member_id" required value={formData.member_id} onChange={(e) => setFormData({...formData, member_id: e.target.value})} />
                  </div>
                </div>
                <div className="grid gap-2">
                  <label htmlFor="amount" className="text-sm font-medium">Amount (₹)</label>
                  <Input id="amount" type="number" step="0.01" min="0" required value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <label htmlFor="due_date" className="text-sm font-medium">Date</label>
                    <Input id="due_date" type="date" required value={formData.due_date} onChange={(e) => setFormData({...formData, due_date: e.target.value})} />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="status" className="text-sm font-medium">Status</label>
                    <select
                      id="status"
                      className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    >
                      <option value="paid">Paid</option>
                      <option value="pending">Pending</option>
                      <option value="overdue">Overdue</option>
                    </select>
                  </div>
                </div>
                <DialogFooter className="mt-4">
                  <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Process & Save"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white/[0.02] backdrop-blur overflow-hidden">
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="flex h-64 items-center justify-center text-destructive">
            Failed to load billing records: {error.message}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Member</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {billingRecords?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                    No billing records found.
                  </TableCell>
                </TableRow>
              ) : (
                billingRecords?.map((record) => {
                  const isOverdue = record.status === 'overdue';
                  const isPaid = record.status === 'paid';
                  
                  return (
                    <TableRow key={record.id} className="border-border hover:bg-white/[0.02]">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium text-foreground">{record.member_name}</span>
                          <span className="font-mono text-xs text-muted-foreground">{record.member_id}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center font-medium">
                          <span className="text-muted-foreground mr-0.5">₹</span>
                          {record.amount.toLocaleString('en-IN')}
                        </div>
                      </TableCell>
                      <TableCell className={isOverdue ? "text-destructive font-medium" : "text-muted-foreground"}>
                        {new Date(record.due_date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`capitalize ${
                            isPaid
                              ? "border-emerald-500/30 text-emerald-500 bg-emerald-500/10"
                              : isOverdue
                              ? "border-destructive/30 text-destructive bg-destructive/10"
                              : "border-amber-500/30 text-amber-500 bg-amber-500/10"
                          }`}
                        >
                          {record.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10" onClick={() => toast.info(`Viewing invoice for ${record.member_name}`)}>
                          View Invoice
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </>
  );
}
