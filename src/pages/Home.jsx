import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, Filter } from 'lucide-react';
import api from '../services/api';

const Home = () => {
  const [activeTab, setActiveTab] = useState('lost');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const storedItems = localStorage.getItem('app_items');
        let allItems = [];
        
        if (storedItems) {
          allItems = JSON.parse(storedItems);
        } else {
          // Default data if completely empty
          const defaultItems = [
            { id: 1, title: 'Blue Backpack', category: 'Bag', type: 'lost', description: 'Left in Library 2nd floor.', date: '2026-04-25', location: 'Library', status: 'pending' },
            { id: 2, title: 'iPhone 13', category: 'Electronics', type: 'found', description: 'Found near cafeteria.', date: '2026-04-26', location: 'Cafeteria', status: 'pending' },
            { id: 3, title: 'Water Bottle', category: 'Accessories', type: 'lost', description: 'Black hydroflask.', date: '2026-04-27', location: 'Gym', status: 'pending' },
            { id: 4, title: 'Keys', category: 'Accessories', type: 'found', description: 'Honda car keys.', date: '2026-04-28', location: 'Parking Lot A', status: 'pending' }
          ];
          allItems = defaultItems;
          localStorage.setItem('app_items', JSON.stringify(defaultItems));
        }

        // Simulating API call delay for UX
        setTimeout(() => {
          setItems(allItems.filter(item => item.type === activeTab));
          setLoading(false);
        }, 300);
      } catch (err) {
        console.error("Error fetching items", err);
        setLoading(false);
      }
    };

    fetchItems();
  }, [activeTab]);

  const filteredItems = items.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-navy">Campus Items</h1>
          <p className="text-slate-blue mt-1">Browse lost and found items across the campus.</p>
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('lost')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${activeTab === 'lost' ? 'bg-white text-navy shadow' : 'text-slate-500 hover:text-navy'}`}
          >
            Lost Items
          </button>
          <button
            onClick={() => setActiveTab('found')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${activeTab === 'found' ? 'bg-white text-navy shadow' : 'text-slate-500 hover:text-navy'}`}
          >
            Found Items
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-navy focus:border-navy bg-white"
            placeholder="Search by title or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 text-navy font-medium bg-white transition-colors">
          <Filter className="h-4 w-4" />
          <span>Filter</span>
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
                <div className="h-48 bg-slate-100 flex items-center justify-center overflow-hidden">
                  {item.image ? (
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-slate-400">No Image</span>
                  )}
                </div>
                <div className="p-5 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-navy truncate pr-2">{item.title}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                  
                  <div className="mt-auto space-y-2 text-sm text-slate-500">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      <span className="truncate">{item.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-4 border-t border-slate-100 bg-slate-50">
                  {item.status === 'claimed' ? (
                    <div className="block w-full text-center py-2 px-4 rounded-lg text-sm font-medium bg-green-100 text-green-800">
                      ✓ Resolved / Claimed
                    </div>
                  ) : (
                    <Link 
                      to={`/item/${item.id}`}
                      className="block w-full text-center py-2 px-4 border border-navy rounded-lg text-sm font-medium text-navy hover:bg-navy hover:text-white transition-colors"
                    >
                      View Details
                    </Link>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-slate-500">
              No items found matching your criteria.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
