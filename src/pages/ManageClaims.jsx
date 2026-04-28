import React, { useState, useEffect } from 'react';
import { Check, X, AlertCircle, FileText, User, Phone, Mail, Calendar } from 'lucide-react';

const ManageClaims = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch claims from local storage mock DB
    const fetchClaims = () => {
      try {
        const storedClaims = localStorage.getItem('app_claims');
        if (storedClaims) {
          setClaims(JSON.parse(storedClaims).reverse()); // Show newest first
        }
        setLoading(false);
      } catch (e) {
        console.error("Error fetching claims", e);
        setLoading(false);
      }
    };
    
    fetchClaims();
  }, []);

  const handleStatusUpdate = (id, newStatus) => {
    // Update local state
    const updatedClaims = claims.map(claim => 
      claim.id === id ? { ...claim, status: newStatus } : claim
    );
    setClaims(updatedClaims);
    
    // Save to local storage
    localStorage.setItem('app_claims', JSON.stringify([...updatedClaims].reverse()));

    // Automatically update the original item if approved
    if (newStatus === 'approved') {
      const claim = claims.find(c => c.id === id);
      if (claim) {
        const storedItems = JSON.parse(localStorage.getItem('app_items') || '[]');
        const updatedItems = storedItems.map(item => {
          if (item.id === claim.itemId) {
            // Change it to a 'found' item and mark as claimed
            return { ...item, type: 'found', status: 'claimed' };
          }
          return item;
        });
        localStorage.setItem('app_items', JSON.stringify(updatedItems));
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy">Manage Claims</h1>
        <p className="text-slate-blue mt-1">Review, approve, or reject student claims.</p>
      </div>

      {claims.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <AlertCircle className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-navy mb-1">No Claims Yet</h3>
          <p className="text-slate-500">There are currently no claim requests to review.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {claims.map((claim) => (
            <div key={claim.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row">
              {/* Left Side: Claim Details */}
              <div className="p-6 md:w-2/3 border-b md:border-b-0 md:border-r border-slate-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-navy">Claim for: {claim.itemTitle}</h2>
                    <p className="text-sm text-slate-500 flex items-center mt-1">
                      <Calendar className="h-4 w-4 mr-1" />
                      Submitted on {claim.date}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    claim.status === 'approved' ? 'bg-green-100 text-green-800' :
                    claim.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {claim.status}
                  </span>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 mb-4 border border-slate-100">
                  <h4 className="text-sm font-semibold text-navy mb-2 flex items-center">
                    <FileText className="h-4 w-4 mr-2 text-slate-500" /> Proof of Ownership
                  </h4>
                  <p className="text-slate-700 text-sm italic">"{claim.proof}"</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center text-sm text-slate-600">
                    <User className="h-4 w-4 mr-2 text-slate-400" />
                    <span>{claim.studentName}</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                    <Mail className="h-4 w-4 mr-2 text-slate-400" />
                    <span>{claim.studentEmail}</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                    <Phone className="h-4 w-4 mr-2 text-slate-400" />
                    <span>{claim.studentPhone || 'No phone provided'}</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Actions */}
              <div className="p-6 md:w-1/3 bg-slate-50 flex flex-col justify-center items-center space-y-4">
                <p className="text-sm font-medium text-slate-500 mb-2">Update Status</p>
                
                {claim.status === 'pending' ? (
                  <>
                    <button 
                      onClick={() => handleStatusUpdate(claim.id, 'approved')}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm font-medium"
                    >
                      <Check className="h-5 w-5" />
                      <span>Approve Claim</span>
                    </button>
                    <button 
                      onClick={() => handleStatusUpdate(claim.id, 'rejected')}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors shadow-sm font-medium"
                    >
                      <X className="h-5 w-5" />
                      <span>Reject Claim</span>
                    </button>
                  </>
                ) : (
                  <div className="text-center">
                    <p className="text-navy font-bold mb-1">
                      Claim {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                    </p>
                    <button 
                      onClick={() => handleStatusUpdate(claim.id, 'pending')}
                      className="text-sm text-slate-500 hover:text-navy underline mt-2"
                    >
                      Reset to Pending
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageClaims;
