import { useAuth } from "@/hooks/use-auth";
import { useRecords } from "@/hooks/use-records";
import { useLocation } from "wouter";
import { 
  Loader2, 
  FileText, 
  Search, 
  Filter, 
  Shield, 
  AlertCircle 
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { DepartmentBadge } from "@/components/DepartmentBadge";
import { SensitivityBadge } from "@/components/SensitivityBadge";
import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Dashboard() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const { data: records, isLoading: isRecordsLoading, error } = useRecords();
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState<string>("all");

  // Redirect if not logged in
  if (!isAuthLoading && !user) {
    setLocation("/login");
    return null;
  }

  if (isAuthLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Filter records based on search and (if admin) selected tab
  const filteredRecords = records?.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(search.toLowerCase()) || 
                          record.content.toLowerCase().includes(search.toLowerCase());
    
    // If admin, filter by selected tab (unless 'all')
    // If not admin, the backend already filters, so we just show what we have
    const matchesDept = user.role === 'admin' 
      ? (selectedDept === 'all' || record.department === selectedDept)
      : (record.department === user.role);

    return matchesSearch && matchesDept;
  });

  const departments = ["all", "academics", "finance", "exams"];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-900">
            {user.role === 'admin' ? 'Master Overview' : 'Department Records'}
          </h1>
          <p className="text-muted-foreground mt-1">
            Accessing securely isolated storage container: <span className="font-semibold text-primary capitalize">{user.role}</span>
          </p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input 
            placeholder="Search secure records..." 
            className="pl-9 bg-white border-gray-200"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Admin Tabs */}
      {user.role === 'admin' && (
        <Tabs defaultValue="all" onValueChange={setSelectedDept} className="w-full">
          <TabsList className="bg-white border border-gray-100 p-1">
            {departments.map((dept) => (
              <TabsTrigger 
                key={dept} 
                value={dept}
                className="capitalize data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {dept === 'all' ? 'All Departments' : dept}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      {/* Content Area */}
      {isRecordsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-gray-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error Accessing Data</AlertTitle>
          <AlertDescription>
            {error instanceof Error ? error.message : "Failed to load records"}
          </AlertDescription>
        </Alert>
      ) : filteredRecords?.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">No Records Found</h3>
          <p className="text-muted-foreground">
            No matching data in this security context.
          </p>
        </div>
      ) : (
        <motion.div 
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.05 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredRecords?.map((record) => (
            <motion.div
              key={record.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
              }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 border-gray-100 group">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <DepartmentBadge department={record.department} />
                    <SensitivityBadge level={record.sensitivityLevel} />
                  </div>
                  <CardTitle className="line-clamp-1 group-hover:text-primary transition-colors">
                    {record.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                    {record.content}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-400 pt-4 border-t border-gray-50">
                    <FileText className="w-3.5 h-3.5" />
                    Record ID: {record.id.toString().padStart(6, '0')}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
