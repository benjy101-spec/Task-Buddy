import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { SmartAssistant } from './components/SmartAssistant';
import { SERVICES, MOCK_CLEANERS } from './constants';
import { ViewState, BookingDraft, UserLocation, Cleaner } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({});
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [locationError, setLocationError] = useState<string>("");
  const [selectedCleaner, setSelectedCleaner] = useState<Cleaner | null>(null);

  // Simulating Geolocation on Mount
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            address: "123 Market St, San Francisco, CA" // Mock reverse geocoding
          });
        },
        (error) => {
          setLocationError("Could not fetch location. Please enter manually.");
          // Default fallback
          setLocation({
            latitude: 37.7749,
            longitude: -122.4194,
            address: "Manual Entry Needed"
          });
        }
      );
    }
  }, []);

  const handleServiceSelect = (id: string) => {
    setSelectedServiceId(id);
    setBookingDraft(prev => ({ ...prev, serviceId: id }));
    setCurrentView(ViewState.SERVICE_DETAILS);
  };

  const handleBookingDraftFromAI = (draft: BookingDraft) => {
    setBookingDraft(draft);
    if (draft.serviceId) setSelectedServiceId(draft.serviceId);
  };

  const handleConfirmBooking = () => {
    // Simulate processing
    setTimeout(() => {
        setCurrentView(ViewState.TRACKING);
    }, 1500);
  };

  const renderHome = () => (
    <div className="p-4 pb-24 animate-fade-in">
      {/* Location Header */}
      <div className="bg-brand-50 rounded-xl p-4 mb-6 flex items-center justify-between shadow-sm border border-brand-100">
        <div>
           <p className="text-xs text-brand-600 font-semibold uppercase tracking-wider">Current Location</p>
           <div className="flex items-center gap-2 text-gray-800 font-medium">
             <i className="fa-solid fa-location-dot text-brand-500"></i>
             <span className="truncate max-w-[200px]">{location?.address || "Locating..."}</span>
           </div>
        </div>
        <button className="text-brand-600 text-sm font-medium">Change</button>
      </div>

      <h2 className="text-lg font-bold text-gray-800 mb-4">Services</h2>
      <div className="grid grid-cols-2 gap-4">
        {SERVICES.map((service) => (
          <div 
            key={service.id}
            onClick={() => handleServiceSelect(service.id)}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-200 transition-all cursor-pointer active:scale-95"
          >
            <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center mb-3 text-xl">
              <i className={`fa-solid ${service.icon}`}></i>
            </div>
            <h3 className="font-bold text-gray-800 mb-1">{service.name}</h3>
            <p className="text-xs text-gray-500 line-clamp-2">{service.description}</p>
            <div className="mt-3 flex items-center justify-between">
               <span className="text-sm font-semibold text-gray-900">${service.basePrice}</span>
               <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                 <i className="fa-solid fa-chevron-right text-xs"></i>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Promo Banner */}
      <div className="mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-5 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="font-bold text-lg mb-1">Subscribe & Save</h3>
          <p className="text-purple-100 text-sm mb-3">Get 20% off when you book a weekly maid.</p>
          <button className="bg-white text-purple-600 px-4 py-2 rounded-lg text-xs font-bold">
            Learn More
          </button>
        </div>
        <i className="fa-solid fa-crown absolute -bottom-4 -right-4 text-9xl text-white opacity-10"></i>
      </div>
    </div>
  );

  const renderServiceDetails = () => {
    const service = SERVICES.find(s => s.id === selectedServiceId);
    if (!service) return null;

    return (
      <div className="pb-24 animate-fade-in">
         <div className="relative h-48">
            <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
            <button 
              onClick={() => setCurrentView(ViewState.HOME)}
              className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-sm"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
         </div>
         
         <div className="p-5 -mt-6 bg-white rounded-t-3xl relative z-10">
            <div className="flex justify-between items-start mb-4">
               <div>
                 <h2 className="text-2xl font-bold text-gray-900">{service.name}</h2>
                 <p className="text-gray-500 text-sm mt-1">{service.description}</p>
               </div>
               <div className="bg-brand-50 px-3 py-1 rounded-lg text-brand-700 font-bold text-lg">
                 ${bookingDraft.estimatedCost || service.basePrice}
               </div>
            </div>

            {/* Cleaner Selection (Uber style) */}
            <h3 className="font-bold text-gray-800 mb-3 mt-6">Choose your Helper</h3>
            <div className="space-y-3">
              {MOCK_CLEANERS.map(cleaner => (
                <div 
                  key={cleaner.id}
                  onClick={() => setSelectedCleaner(cleaner)}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedCleaner?.id === cleaner.id 
                      ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500' 
                      : 'border-gray-100 bg-white'
                  }`}
                >
                   <img src={cleaner.image} alt={cleaner.name} className="w-12 h-12 rounded-full object-cover" />
                   <div className="flex-1">
                      <div className="flex justify-between">
                         <h4 className="font-bold text-gray-900">{cleaner.name}</h4>
                         <div className="flex items-center gap-1 text-yellow-500 text-xs">
                            <i className="fa-solid fa-star"></i>
                            <span>{cleaner.rating}</span>
                         </div>
                      </div>
                      <p className="text-xs text-gray-500">{cleaner.jobsCompleted} jobs • ${cleaner.hourlyRate}/hr</p>
                      {cleaner.isSubscribed && (
                         <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full mt-1 inline-block">
                           Your Regular
                         </span>
                      )}
                   </div>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div className="fixed bottom-[80px] left-0 right-0 p-4 bg-white border-t border-gray-100">
               <button 
                 onClick={handleConfirmBooking}
                 disabled={!selectedCleaner}
                 className="w-full bg-brand-600 text-white py-3.5 rounded-xl font-bold text-lg shadow-lg shadow-brand-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-700 transition-colors"
               >
                 {selectedCleaner ? `Book ${selectedCleaner.name}` : 'Select a Cleaner'}
               </button>
            </div>
         </div>
      </div>
    );
  };

  const renderTracking = () => (
    <div className="h-[calc(100vh-130px)] relative flex flex-col">
      {/* Simulated Map */}
      <div className="flex-1 bg-gray-200 relative overflow-hidden">
         {/* Map Background Pattern */}
         <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
         
         {/* Simulated Route */}
         <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 border-4 border-brand-400/30 rounded-full animate-ping absolute"></div>
            <div className="w-32 h-32 bg-brand-500/20 rounded-full absolute"></div>
            
            {/* User Pin */}
            <div className="absolute z-10">
               <div className="w-8 h-8 bg-brand-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white">
                 <i className="fa-solid fa-house text-xs"></i>
               </div>
               <div className="w-2 h-4 bg-brand-600 mx-auto rounded-b-full -mt-1"></div>
            </div>
         </div>

         {/* Floating Status Card */}
         <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow-xl border border-gray-100 animate-slide-up">
            <div className="flex items-center justify-between mb-3">
               <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">EN ROUTE</span>
               <span className="text-sm font-bold text-gray-900">Arriving in 12 mins</span>
            </div>
            
            {selectedCleaner ? (
               <div className="flex items-center gap-3 border-t border-gray-100 pt-3">
                  <img src={selectedCleaner.image} alt="cleaner" className="w-12 h-12 rounded-full object-cover border-2 border-brand-100" />
                  <div className="flex-1">
                     <h4 className="font-bold text-gray-900">{selectedCleaner.name}</h4>
                     <div className="flex gap-2 mt-1">
                       <button className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-200"><i className="fa-solid fa-phone text-gray-600 text-xs"></i></button>
                       <button className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-200"><i className="fa-solid fa-message text-gray-600 text-xs"></i></button>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-xs text-gray-500">Car</p>
                     <p className="font-mono font-bold text-sm">Toyota 821</p>
                  </div>
               </div>
            ) : (
               <div className="text-center py-2 text-gray-500">
                 Looking for a cleaner...
               </div>
            )}
         </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6">My Account</h2>
      <div className="bg-white rounded-xl shadow-sm p-4 mb-4 flex items-center gap-4">
        <img src="https://picsum.photos/100/100?random=user" className="w-16 h-16 rounded-full" alt="Me" />
        <div>
          <h3 className="font-bold text-lg">John Doe</h3>
          <p className="text-sm text-gray-500">San Francisco, CA</p>
        </div>
      </div>

      <div className="space-y-2">
        <button className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center"><i className="fa-solid fa-repeat"></i></div>
            <span className="font-medium">Subscriptions</span>
          </div>
          <i className="fa-solid fa-chevron-right text-gray-300"></i>
        </button>
        <button className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center"><i className="fa-solid fa-credit-card"></i></div>
            <span className="font-medium">Payment Methods</span>
          </div>
          <i className="fa-solid fa-chevron-right text-gray-300"></i>
        </button>
        <button className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center"><i className="fa-solid fa-clock-rotate-left"></i></div>
            <span className="font-medium">History</span>
          </div>
          <i className="fa-solid fa-chevron-right text-gray-300"></i>
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      <Navbar />
      
      <main className="pt-2">
        {currentView === ViewState.HOME && renderHome()}
        {currentView === ViewState.SERVICE_DETAILS && renderServiceDetails()}
        {currentView === ViewState.AI_ASSISTANT && (
          <SmartAssistant 
            onBookingDraft={handleBookingDraftFromAI} 
            onNavigate={setCurrentView}
          />
        )}
        {currentView === ViewState.TRACKING && renderTracking()}
        {currentView === ViewState.PROFILE && renderProfile()}
      </main>

      <BottomNav currentView={currentView} onNavigate={setCurrentView} />
    </div>
  );
};

export default App;