import React, { useState } from 'react';
import { Package, Search, Plus, Edit2, Trash2, X } from 'lucide-react';
import api from '../services/api';

const ManageItems = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [items, setItems] = useState([]);

  React.useEffect(() => {
    const storedItems = localStorage.getItem('app_items');
    if (storedItems) {
      setItems(JSON.parse(storedItems));
    } else {
      const defaultItems = [
        { id: 1, title: 'Blue Backpack', category: 'Bag', type: 'lost', date: '2026-04-25', location: 'Library', status: 'pending', description: 'Left in Library 2nd floor.' },
        { id: 2, title: 'iPhone 13', category: 'Electronics', type: 'found', date: '2026-04-26', location: 'Cafeteria', status: 'pending', description: 'Found near cafeteria.' },
        { id: 3, title: 'Water Bottle', category: 'Accessories', type: 'lost', description: 'Black hydroflask.', date: '2026-04-27', location: 'Gym', status: 'pending' },
        { id: 4, title: 'Keys', category: 'Accessories', type: 'found', description: 'Honda car keys.', date: '2026-04-28', location: 'Parking Lot A', status: 'pending' }
      ];
      setItems(defaultItems);
      localStorage.setItem('app_items', JSON.stringify(defaultItems));
    }
  }, []);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Electronics',
    type: 'lost',
    description: '',
    location: '',
    date: '',
    image: null
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newItem = {
        id: Date.now(),
        ...formData,
        status: 'pending'
      };
      
      const updatedItems = [...items, newItem];
      setItems(updatedItems);
      localStorage.setItem('app_items', JSON.stringify(updatedItems));
      
      setIsModalOpen(false);
      setFormData({ title: '', category: 'Electronics', type: 'lost', description: '', location: '', date: '', image: null });
      
      alert('Item successfully posted!');
    } catch (err) {
      console.error('Error adding item', err);
      alert('Failed to post item');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-navy">Manage Items</h1>
          <p className="text-slate-blue mt-1">Add, edit, or remove lost and found items.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="mt-4 md:mt-0 flex items-center space-x-2 bg-navy text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
        >
          <Plus className="h-5 w-5" />
          <span>Post New Item</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <div className="relative w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-md focus:ring-navy focus:border-navy sm:text-sm"
              placeholder="Search items..."
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Item</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-slate-100 rounded-md flex items-center justify-center overflow-hidden border border-slate-200">
                        {item.image ? (
                           <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                        ) : (
                           <Package className="h-5 w-5 text-slate-400" />
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-navy">{item.title}</div>
                        <div className="text-sm text-slate-500">{item.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.type === 'lost' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                      {item.type.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {item.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {item.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-slate-blue hover:text-navy mr-3"><Edit2 className="h-4 w-4" /></button>
                    <button className="text-red-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Item Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 shrink-0">
              <h3 className="text-lg font-bold text-navy">Post New Item</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-navy mb-1">Item Title</label>
                    <input type="text" name="title" value={formData.title} onChange={handleInputChange} required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-navy focus:border-navy" placeholder="e.g. Blue Backpack" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1">Type</label>
                    <select name="type" value={formData.type} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-navy focus:border-navy">
                      <option value="lost">Lost Item</option>
                      <option value="found">Found Item</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1">Category</label>
                    <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-navy focus:border-navy">
                      <option value="Electronics">Electronics</option>
                      <option value="Bag">Bag/Backpack</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Documents">Documents/IDs</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-navy mb-1">Location</label>
                    <input type="text" name="location" value={formData.location} onChange={handleInputChange} required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-navy focus:border-navy" placeholder="Where was it lost/found?" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-navy mb-1">Date</label>
                    <input type="date" name="date" value={formData.date} onChange={handleInputChange} required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-navy focus:border-navy" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-navy mb-1">Upload Image</label>
                    <input type="file" accept="image/*" onChange={handleImageChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-navy focus:border-navy file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-navy file:text-white hover:file:bg-slate-800" />
                    {formData.image && (
                      <div className="mt-2 flex justify-center">
                        <img src={formData.image} alt="Preview" className="h-24 w-24 object-cover rounded-md border border-slate-300" />
                      </div>
                    )}
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-navy mb-1">Description</label>
                    <textarea name="description" value={formData.description} onChange={handleInputChange} rows="3" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-navy focus:border-navy" placeholder="Provide extra details..."></textarea>
                  </div>
                </div>
                <div className="mt-6 flex justify-end space-x-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-slate-300 rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="px-4 py-2 bg-navy text-white rounded-md hover:bg-slate-800 transition-colors shadow-sm">
                    Post Item
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageItems;
