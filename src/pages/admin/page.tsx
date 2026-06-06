import { useEffect, useState } from 'react';

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  property_type: string | null;
  address: string | null;
  concern: string | null;
  message: string | null;
  selected_reason: string | null;
  created_at: string;
}

interface Estimate {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  service: string | null;
  address: string | null;
  message: string | null;
  created_at: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'leads' | 'estimates'>('leads');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [estimates, setEstimates] = useState<Estimate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [propertyFilter, setPropertyFilter] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  
  // Details Modal State
  const [selectedItem, setSelectedItem] = useState<Lead | Estimate | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const leadsRes = await fetch('/api/leads');
      const estimatesRes = await fetch('/api/estimates');
      
      if (!leadsRes.ok || !estimatesRes.ok) {
        throw new Error('Failed to fetch data from backend server.');
      }
      
      const leadsData = await leadsRes.json();
      const estimatesData = await estimatesRes.json();
      
      setLeads(leadsData);
      setEstimates(estimatesData);
      setError('');
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching submissions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatDate = (dateString: string) => {
    try {
      const d = new Date(dateString.replace(' ', 'T')); // Handle sqlite format
      return d.toLocaleDateString('en-CA', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return dateString;
    }
  };

  // Filter Leads
  const filteredLeads = leads.filter((l) => {
    const matchesSearch = 
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.phone.includes(searchTerm);
    const matchesProperty = propertyFilter ? l.property_type === propertyFilter : true;
    return matchesSearch && matchesProperty;
  });

  // Filter Estimates
  const filteredEstimates = estimates.filter((e) => {
    const fullName = `${e.first_name} ${e.last_name}`.toLowerCase();
    const matchesSearch = 
      fullName.includes(searchTerm.toLowerCase()) ||
      e.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.phone && e.phone.includes(searchTerm));
    const matchesService = serviceFilter ? e.service === serviceFilter : true;
    return matchesSearch && matchesService;
  });

  return (
    <div className="min-h-screen bg-foreground-950 text-white font-body p-6 md:p-10 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="gold-divider w-8"></div>
              <span className="font-label text-xs font-semibold tracking-widest text-accent-400 uppercase">
                Database Submissions
              </span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-black text-white">
              Citadel Admin Portal
            </h1>
          </div>
          <button
            onClick={fetchData}
            className="flex items-center gap-2 bg-white/10 hover:bg-accent-500/20 hover:border-accent-500/40 border border-white/15 px-5 py-2.5 rounded-full transition-all duration-300 w-fit"
          >
            <i className="ri-refresh-line"></i>
            <span className="font-label text-xs font-bold uppercase tracking-wider">Sync Database</span>
          </button>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary-500/30 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider">Total Roof Assessments</span>
              <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center">
                <i className="ri-file-list-3-line text-primary-400"></i>
              </div>
            </div>
            <p className="font-heading text-4xl font-black text-white">{leads.length}</p>
            <p className="font-body text-xs text-white/40 mt-1">Lead captures submitted</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-accent-500/30 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider">Total Estimate Requests</span>
              <div className="w-8 h-8 rounded-lg bg-accent-500/10 flex items-center justify-center">
                <i className="ri-calculator-line text-accent-400"></i>
              </div>
            </div>
            <p className="font-heading text-4xl font-black text-white">{estimates.length}</p>
            <p className="font-body text-xs text-white/40 mt-1">Estimate quotes requested</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 sm:col-span-2 md:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <span className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider">Database Status</span>
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <i className="ri-database-2-line text-white/80"></i>
              </div>
            </div>
            <p className="font-heading text-xl font-bold text-white flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
              SQLite Online
            </p>
            <p className="font-body text-xs text-white/40 mt-2">`citadel.db` locally active</p>
          </div>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-300 p-4 rounded-xl mb-6 flex items-start gap-3">
            <i className="ri-error-warning-line text-lg flex-shrink-0"></i>
            <div>
              <p className="font-label text-sm font-semibold">Error Loading Submissions</p>
              <p className="font-body text-xs text-rose-300/80 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Tabs and Controls */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            {/* Tabs */}
            <div className="flex bg-white/5 p-1.5 rounded-full border border-white/10 w-fit">
              <button
                onClick={() => {
                  setActiveTab('leads');
                  setSearchTerm('');
                }}
                className={`px-6 py-2 rounded-full font-label text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === 'leads' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'text-white/60 hover:text-white'
                }`}
              >
                Roof Assessments ({leads.length})
              </button>
              <button
                onClick={() => {
                  setActiveTab('estimates');
                  setSearchTerm('');
                }}
                className={`px-6 py-2 rounded-full font-label text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === 'estimates' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'text-white/60 hover:text-white'
                }`}
              >
                Estimate Requests ({estimates.length})
              </button>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-center gap-4 flex-1 md:justify-end max-w-xl">
              {/* Search */}
              <div className="relative w-full sm:flex-1">
                <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-white/40"></i>
                <input
                  type="text"
                  placeholder="Search by name, email, phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-primary-500 text-white placeholder-white/30 font-body text-sm rounded-full pl-11 pr-4 py-2.5 outline-none transition-colors duration-300"
                />
              </div>

              {/* Dynamic Filter */}
              {activeTab === 'leads' ? (
                <select
                  value={propertyFilter}
                  onChange={(e) => setPropertyFilter(e.target.value)}
                  className="w-full sm:w-44 bg-white/5 border border-white/10 focus:border-primary-500 text-white font-body text-sm rounded-full px-4 py-2.5 outline-none transition-colors duration-300 cursor-pointer"
                >
                  <option value="" className="bg-foreground-950 text-white">All Properties</option>
                  <option value="residential" className="bg-foreground-950 text-white">Residential</option>
                  <option value="townhouse" className="bg-foreground-950 text-white">Townhouse</option>
                  <option value="strata" className="bg-foreground-950 text-white">Strata</option>
                  <option value="commercial" className="bg-foreground-950 text-white">Commercial</option>
                  <option value="industrial" className="bg-foreground-950 text-white">Industrial</option>
                </select>
              ) : (
                <select
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  className="w-full sm:w-44 bg-white/5 border border-white/10 focus:border-primary-500 text-white font-body text-sm rounded-full px-4 py-2.5 outline-none transition-colors duration-300 cursor-pointer"
                >
                  <option value="" className="bg-foreground-950 text-white">All Services</option>
                  <option value="Commercial Roofing" className="bg-foreground-950 text-white">Commercial</option>
                  <option value="Residential Roofing" className="bg-foreground-950 text-white">Residential</option>
                  <option value="Strata Roofing" className="bg-foreground-950 text-white">Strata</option>
                  <option value="Torch-On Roofing" className="bg-foreground-950 text-white">Torch-On</option>
                  <option value="Waterproofing" className="bg-foreground-950 text-white">Waterproofing</option>
                  <option value="Repair & Maintenance" className="bg-foreground-950 text-white">Repairs</option>
                  <option value="Emergency Service" className="bg-foreground-950 text-white">Emergency</option>
                </select>
              )}
            </div>
          </div>

          {/* Submissions Loader */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <i className="ri-loader-4-line text-accent-400 text-4xl animate-spin"></i>
              <p className="font-label text-xs text-white/40 uppercase tracking-widest font-semibold">Reading SQLite submissions...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              {activeTab === 'leads' ? (
                filteredLeads.length === 0 ? (
                  <p className="text-center text-white/40 py-16 font-body text-sm">No roof assessments found matching search parameters.</p>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 font-label text-xs font-semibold text-white/40 uppercase tracking-wider">
                        <th className="py-4 px-4">Date</th>
                        <th className="py-4 px-4">Name</th>
                        <th className="py-4 px-4">Contact</th>
                        <th className="py-4 px-4">Property</th>
                        <th className="py-4 px-4">Reason</th>
                        <th className="py-4 px-4 text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredLeads.map((l) => (
                        <tr key={l.id} className="hover:bg-white/5 transition-colors duration-300 font-body text-sm group">
                          <td className="py-4 px-4 text-white/80">{formatDate(l.created_at)}</td>
                          <td className="py-4 px-4 font-semibold text-white">{l.name}</td>
                          <td className="py-4 px-4">
                            <p className="text-white/80">{l.email}</p>
                            <p className="text-white/40 text-xs">{l.phone}</p>
                          </td>
                          <td className="py-4 px-4">
                            <span className="bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs px-2.5 py-1 rounded-full uppercase font-semibold">
                              {l.property_type || 'Unspecified'}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-white/60">{l.selected_reason || 'General Inquiry'}</td>
                          <td className="py-4 px-4 text-right">
                            <button
                              onClick={() => setSelectedItem(l)}
                              className="font-label text-xs font-bold uppercase tracking-wider text-accent-400 group-hover:text-accent-300 transition-colors duration-300"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )
              ) : (
                filteredEstimates.length === 0 ? (
                  <p className="text-center text-white/40 py-16 font-body text-sm">No estimate requests found matching search parameters.</p>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 font-label text-xs font-semibold text-white/40 uppercase tracking-wider">
                        <th className="py-4 px-4">Date</th>
                        <th className="py-4 px-4">Name</th>
                        <th className="py-4 px-4">Contact</th>
                        <th className="py-4 px-4">Service</th>
                        <th className="py-4 px-4 text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredEstimates.map((e) => (
                        <tr key={e.id} className="hover:bg-white/5 transition-colors duration-300 font-body text-sm group">
                          <td className="py-4 px-4 text-white/80">{formatDate(e.created_at)}</td>
                          <td className="py-4 px-4 font-semibold text-white">{e.first_name} {e.last_name}</td>
                          <td className="py-4 px-4">
                            <p className="text-white/80">{e.email}</p>
                            <p className="text-white/40 text-xs">{e.phone || 'N/A'}</p>
                          </td>
                          <td className="py-4 px-4">
                            <span className="bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs px-2.5 py-1 rounded-full uppercase font-semibold">
                              {e.service || 'General Estimate'}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <button
                              onClick={() => setSelectedItem(e)}
                              className="font-label text-xs font-bold uppercase tracking-wider text-accent-400 group-hover:text-accent-300 transition-colors duration-300"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )
              )}
            </div>
          )}
        </div>
      </div>

      {/* Details View Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-foreground-900 border border-white/10 rounded-3xl w-full max-w-xl p-8 relative shadow-2xl">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 text-white"
            >
              <i className="ri-close-line text-lg"></i>
            </button>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-divider w-8"></div>
              <span className="font-label text-xs font-semibold tracking-wider text-accent-400 uppercase">
                {activeTab === 'leads' ? 'Roof Assessment Submission' : 'Estimate Request Submission'}
              </span>
            </div>

            <h3 className="font-heading text-2xl font-bold text-white mb-6">
              {activeTab === 'leads' ? (selectedItem as Lead).name : `${(selectedItem as Estimate).first_name} ${(selectedItem as Estimate).last_name}`}
            </h3>

            <div className="flex flex-col gap-5 font-body text-sm">
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/5">
                <div>
                  <p className="font-label text-xs text-white/40 uppercase tracking-wider">Email Address</p>
                  <p className="text-white mt-1">{selectedItem.email}</p>
                </div>
                <div>
                  <p className="font-label text-xs text-white/40 uppercase tracking-wider">Phone Number</p>
                  <p className="text-white mt-1">{selectedItem.phone || 'N/A'}</p>
                </div>
              </div>

              {activeTab === 'leads' ? (
                <>
                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/5">
                    <div>
                      <p className="font-label text-xs text-white/40 uppercase tracking-wider">Property Type</p>
                      <p className="text-white mt-1 uppercase font-semibold text-xs text-primary-400">{(selectedItem as Lead).property_type || 'Unspecified'}</p>
                    </div>
                    <div>
                      <p className="font-label text-xs text-white/40 uppercase tracking-wider">Primary Concern</p>
                      <p className="text-white mt-1">{(selectedItem as Lead).concern || 'Unspecified'}</p>
                    </div>
                  </div>
                  <div className="pb-4 border-b border-white/5">
                    <p className="font-label text-xs text-white/40 uppercase tracking-wider">Property Address</p>
                    <p className="text-white mt-1">{(selectedItem as Lead).address || 'Unspecified'}</p>
                  </div>
                  { (selectedItem as Lead).selected_reason && (
                    <div className="pb-4 border-b border-white/5">
                      <p className="font-label text-xs text-white/40 uppercase tracking-wider">Selected Benefit Reason</p>
                      <p className="text-white mt-1">{(selectedItem as Lead).selected_reason}</p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/5">
                    <div>
                      <p className="font-label text-xs text-white/40 uppercase tracking-wider">Service Needed</p>
                      <p className="text-white mt-1 uppercase font-semibold text-xs text-accent-400">{(selectedItem as Estimate).service || 'Unspecified'}</p>
                    </div>
                    <div>
                      <p className="font-label text-xs text-white/40 uppercase tracking-wider">Submission Date</p>
                      <p className="text-white mt-1">{formatDate(selectedItem.created_at)}</p>
                    </div>
                  </div>
                  <div className="pb-4 border-b border-white/5">
                    <p className="font-label text-xs text-white/40 uppercase tracking-wider">Property Address</p>
                    <p className="text-white mt-1">{(selectedItem as Estimate).address || 'Unspecified'}</p>
                  </div>
                </>
              )}

              <div>
                <p className="font-label text-xs text-white/40 uppercase tracking-wider">Message / Project Details</p>
                <div className="mt-2 p-4 bg-white/5 rounded-2xl border border-white/10 max-h-48 overflow-y-auto leading-relaxed text-white/80">
                  {selectedItem.message || 'No description provided.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
