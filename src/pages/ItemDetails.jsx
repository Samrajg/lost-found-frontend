import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Package, MapPin, Calendar, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState(false);
  
  const [claimData, setClaimData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    proof: ''
  });

  useEffect(() => {
    // Fetch item from local storage mock DB
    const fetchItemDetails = () => {
      try {
        const storedItems = localStorage.getItem('app_items');
        if (storedItems) {
          const items = JSON.parse(storedItems);
          const foundItem = items.find(i => i.id.toString() === id);
          setItem(foundItem);
        }
        setLoading(false);
      } catch (e) {
        console.error("Error fetching item details", e);
        setLoading(false);
      }
    };
    
    fetchItemDetails();
  }, [id]);

  const handleClaimSubmit = (e) => {
    e.preventDefault();
    
    // Save claim to local storage mock DB
    const storedClaims = localStorage.getItem('app_claims');
    const claims = storedClaims ? JSON.parse(storedClaims) : [];
    
    const newClaim = {
      id: Date.now(),
      itemId: item.id,
      itemTitle: item.title,
      studentName: claimData.name,
      studentEmail: claimData.email,
      studentPhone: claimData.phone,
      proof: claimData.proof,
      status: 'pending',
      date: new Date().toISOString().split('T')[0]
    };
    
    localStorage.setItem('app_claims', JSON.stringify([...claims, newClaim]));
    
    setClaimSuccess(true);
    setIsClaimModalOpen(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy"></div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-navy mb-2">Item Not Found</h2>
        <p className="text-slate-500 mb-6">The item you are looking for does not exist or has been removed.</p>
        <button onClick={() => navigate(-1)} className="px-6 py-2 bg-navy text-white rounded-lg hover:bg-slate-800">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center space-x-2 text-slate-500 hover:text-navy mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Items</span>
      </button>

      {claimSuccess && (
        <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start">
          <CheckCircle2 className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-green-800 font-bold">Claim Request Submitted Successfully!</h3>
            <p className="text-green-700 text-sm mt-1">
              Your claim for <strong>{item.title}</strong> has been sent to the admins. You will be contacted at {claimData.email} or the phone number provided once reviewed.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Section */}
          <div className="bg-slate-100 h-64 md:h-full min-h-[300px] flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 relative">
            <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm z-10 ${item.type === 'lost' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
              {item.type}
            </span>
            {item.image ? (
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            ) : (
              <Package className="h-20 w-20 text-slate-300" />
            )}
          </div>

          {/* Details Section */}
          <div className="p-8 flex flex-col h-full">
            <div className="mb-2">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-600 mb-3">
                {item.category}
              </span>
              <h1 className="text-3xl font-bold text-navy leading-tight">{item.title}</h1>
            </div>

            <div className="space-y-4 my-6 py-6 border-y border-slate-100 flex-grow">
              <div className="flex items-start space-x-3 text-slate-600">
                <MapPin className="h-5 w-5 text-slate-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-navy">Location</p>
                  <p>{item.location}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 text-slate-600">
                <Calendar className="h-5 w-5 text-slate-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-navy">Date {item.type === 'lost' ? 'Lost' : 'Found'}</p>
                  <p>{item.date}</p>
                </div>
              </div>
              <div className="mt-4 pt-4">
                <p className="text-sm font-medium text-navy mb-1">Description</p>
                <p className="text-slate-600 whitespace-pre-wrap">{item.description || 'No additional description provided.'}</p>
              </div>
            </div>

            {/* Actions */}
            {!claimSuccess && user?.role === 'student' && (
              <button 
                onClick={() => setIsClaimModalOpen(true)}
                className="w-full py-3 px-4 bg-navy text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-sm text-lg"
              >
                Claim This Item
              </button>
            )}
            {user?.role === 'admin' && (
              <div className="text-center p-3 bg-slate-50 rounded-lg text-sm text-slate-500 border border-slate-200">
                You are viewing this as an admin. Manage claims in the Dashboard.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Claim Modal */}
      {isClaimModalOpen && (
        <div className="fixed inset-0 bg-slate-900 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-navy">Request to Claim Item</h3>
              <p className="text-sm text-slate-500 mt-1">Please provide your details to verify ownership.</p>
            </div>
            
            <form onSubmit={handleClaimSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-navy mb-1">Full Name <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  required
                  value={claimData.name}
                  onChange={(e) => setClaimData({...claimData, name: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-navy focus:border-navy" 
                  placeholder="e.g. Jane Doe"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-navy mb-1">Email <span className="text-red-500">*</span></label>
                <input 
                  type="email" 
                  required
                  value={claimData.email}
                  onChange={(e) => setClaimData({...claimData, email: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-navy focus:border-navy" 
                  placeholder="e.g. jane@college.edu"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-navy mb-1">Phone Number <span className="text-red-500">*</span></label>
                <input 
                  type="tel" 
                  required
                  value={claimData.phone}
                  onChange={(e) => setClaimData({...claimData, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-navy focus:border-navy" 
                  placeholder="e.g. 555-0192" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-navy mb-1">Proof of Ownership <span className="text-red-500">*</span></label>
                <textarea 
                  required
                  value={claimData.proof}
                  onChange={(e) => setClaimData({...claimData, proof: e.target.value})}
                  rows="3" 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-navy focus:border-navy" 
                  placeholder="Describe specific details only the owner would know..."
                ></textarea>
              </div>

              <div className="mt-8 flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setIsClaimModalOpen(false)} className="px-5 py-2.5 border border-slate-300 rounded-lg text-slate-700 bg-white hover:bg-slate-50 transition-colors font-medium">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2.5 bg-navy text-white rounded-lg hover:bg-slate-800 transition-colors shadow-sm font-medium">
                  Submit Claim
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemDetails;
