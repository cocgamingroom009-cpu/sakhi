
import React, { useState, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Upload, CheckCircle, ChevronDown, Info } from 'lucide-react';
import { FABRIC_OPTIONS, NECK_OPTIONS, SLEEVE_OPTIONS } from '../types';
import { saveOrder } from '../services/orderService';

const CustomOrderForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preSelectedProduct = searchParams.get('product') || '';
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    productName: preSelectedProduct,
    bust: '',
    waist: '',
    hip: '',
    shoulder: '',
    fullLength: '',
    sleeveLength: '',
    fabric: FABRIC_OPTIONS[0],
    color: '',
    neckDesign: NECK_OPTIONS[0],
    sleeveStyle: SLEEVE_OPTIONS[0],
    lining: true,
    notes: '',
    referenceImage: ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = () => {
    setFormData(prev => ({ ...prev, lining: !prev.lining }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, referenceImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      saveOrder({
        personalDetails: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone
        },
        productName: formData.productName || 'Custom Design',
        measurements: {
          bust: formData.bust,
          waist: formData.waist,
          hip: formData.hip,
          shoulder: formData.shoulder,
          fullLength: formData.fullLength,
          sleeveLength: formData.sleeveLength
        },
        customization: {
          fabric: formData.fabric,
          color: formData.color,
          neckDesign: formData.neckDesign,
          sleeveStyle: formData.sleeveStyle,
          lining: formData.lining,
          notes: formData.notes,
          referenceImage: formData.referenceImage
        }
      });
      setLoading(false);
      setSuccess(true);
      window.scrollTo(0,0);
    }, 2500); // Slightly longer delay to appreciate the loading screen
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-[100] bg-sakhi-bg flex items-center justify-center animate-fade-in">
        <div className="animate-pulse flex flex-col items-center">
            <img 
               src="/logo.svg" 
               alt="Processing..." 
               className="h-40 md:h-64 w-auto object-contain drop-shadow-lg"
            />
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="bg-white rounded-3xl p-12 shadow-xl text-center border-t-4 border-sakhi-dark animate-fade-in">
        <div className="mx-auto w-24 h-24 bg-sakhi-bg rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="text-sakhi-dark w-12 h-12" />
        </div>
        <h2 className="font-serif text-3xl text-sakhi-dark mb-4">Order Placed Successfully!</h2>
        <p className="text-stone-600 mb-8 max-w-md mx-auto">
          Thank you, {formData.fullName}. We have received your customization request. Our stylist will review your measurements and contact you shortly at {formData.phone}.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="bg-sakhi-dark text-white px-8 py-3 rounded-full hover:bg-sakhi-light transition-colors"
        >
          Return Home
        </button>
      </div>
    );
  }

  const InputGroup = ({ label, name, type = "text", placeholder = "", required = false, width = "full" }: any) => (
    <div className={`mb-4 ${width === 'half' ? 'col-span-1' : 'col-span-2'}`}>
      <label className="block text-xs font-bold text-sakhi-dark uppercase tracking-widest mb-2">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={(formData as any)[name]}
        onChange={handleInputChange}
        placeholder={placeholder}
        required={required}
        className="w-full bg-sakhi-subtle border border-sakhi-dark/20 rounded-lg px-4 py-3 text-stone-700 focus:outline-none focus:border-sakhi-dark focus:ring-1 focus:ring-sakhi-dark transition-all"
      />
    </div>
  );

  const SelectGroup = ({ label, name, options }: any) => (
    <div className="mb-4 col-span-1">
      <label className="block text-xs font-bold text-sakhi-dark uppercase tracking-widest mb-2">
        {label}
      </label>
      <div className="relative">
        <select
          name={name}
          value={(formData as any)[name]}
          onChange={handleInputChange}
          className="w-full bg-sakhi-subtle border border-sakhi-dark/20 rounded-lg px-4 py-3 text-stone-700 appearance-none focus:outline-none focus:border-sakhi-dark"
        >
          {options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <ChevronDown className="absolute right-3 top-3.5 text-sakhi-dark pointer-events-none" size={16} />
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-sakhi-dark/5">
      {/* Product Banner */}
      <div className="bg-sakhi-dark p-6 text-white text-center">
        <p className="text-xs uppercase tracking-widest opacity-80 mb-1">Customizing</p>
        <h3 className="font-serif text-2xl">{formData.productName || 'Your Custom Design'}</h3>
      </div>

      <div className="p-8 md:p-12 space-y-12">
        
        {/* Section 1: Personal Details */}
        <div className="animate-fade-in">
          <h4 className="font-serif text-2xl text-sakhi-dark mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-sakhi-bg text-sakhi-dark text-sm font-bold flex items-center justify-center">1</span>
            Personal Details
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputGroup label="Full Name" name="fullName" required width="half" />
            <InputGroup label="Phone Number" name="phone" type="tel" required width="half" />
            <InputGroup label="Email Address" name="email" type="email" width="full" />
          </div>
        </div>

        <div className="border-t border-sakhi-dark/10"></div>

        {/* Section 2: Measurements */}
        <div className="animate-fade-in delay-100">
           <div className="flex justify-between items-center mb-6">
            <h4 className="font-serif text-2xl text-sakhi-dark flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-sakhi-bg text-sakhi-dark text-sm font-bold flex items-center justify-center">2</span>
              Measurements (Inches)
            </h4>
            <div className="group relative">
               <Info className="text-sakhi-light cursor-help" size={20}/>
               <div className="absolute right-0 w-48 bg-stone-800 text-white text-xs p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                 Please measure closely to the body.
               </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <InputGroup label="Bust" name="bust" type="number" required width="half" />
            <InputGroup label="Waist" name="waist" type="number" required width="half" />
            <InputGroup label="Hip" name="hip" type="number" required width="half" />
            <InputGroup label="Shoulder" name="shoulder" type="number" required width="half" />
            <InputGroup label="Full Length" name="fullLength" type="number" required width="half" />
            <InputGroup label="Sleeve Length" name="sleeveLength" type="number" required width="half" />
          </div>
        </div>

        <div className="border-t border-sakhi-dark/10"></div>

        {/* Section 3: Customization */}
        <div className="animate-fade-in delay-200">
          <h4 className="font-serif text-2xl text-sakhi-dark mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-sakhi-bg text-sakhi-dark text-sm font-bold flex items-center justify-center">3</span>
            Design Preferences
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <SelectGroup label="Fabric Preference" name="fabric" options={FABRIC_OPTIONS} />
            <div className="mb-4 col-span-1">
              <label className="block text-xs font-bold text-sakhi-dark uppercase tracking-widest mb-2">Color</label>
              <input 
                type="text" 
                name="color" 
                value={formData.color} 
                onChange={handleInputChange} 
                placeholder="e.g. Sage Green, Dusty Rose"
                className="w-full bg-sakhi-subtle border border-sakhi-dark/20 rounded-lg px-4 py-3 focus:outline-none focus:border-sakhi-dark"
              />
            </div>
            <SelectGroup label="Neck Design" name="neckDesign" options={NECK_OPTIONS} />
            <SelectGroup label="Sleeve Style" name="sleeveStyle" options={SLEEVE_OPTIONS} />
          </div>

          <div className="flex items-center gap-4 mb-8">
            <label className="text-sm font-medium text-stone-700">Add Lining?</label>
            <button
              type="button"
              onClick={handleToggle}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${formData.lining ? 'bg-sakhi-dark' : 'bg-stone-300'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.lining ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
            <span className="text-xs text-stone-500">{formData.lining ? 'Yes' : 'No'}</span>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-bold text-sakhi-dark uppercase tracking-widest mb-2">Reference Image</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-sakhi-dark/30 rounded-xl p-8 text-center cursor-pointer hover:bg-sakhi-bg/50 transition-colors"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileChange}
              />
              {formData.referenceImage ? (
                <div className="relative h-40 w-full">
                  <img src={formData.referenceImage} alt="Reference" className="h-full w-full object-contain" />
                  <p className="text-xs text-stone-500 mt-2">Click to replace</p>
                </div>
              ) : (
                <div className="flex flex-col items-center text-stone-500">
                  <Upload className="mb-2" />
                  <p className="text-sm font-medium">Click to upload inspiration</p>
                  <p className="text-xs">JPG, PNG up to 5MB</p>
                </div>
              )}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-bold text-sakhi-dark uppercase tracking-widest mb-2">Additional Design Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={4}
              placeholder="Any specific requests or details..."
              className="w-full bg-sakhi-subtle border border-sakhi-dark/20 rounded-lg px-4 py-3 text-stone-700 focus:outline-none focus:border-sakhi-dark"
            ></textarea>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-4 rounded-xl font-serif text-xl tracking-wide text-white transition-all shadow-lg bg-sakhi-dark hover:bg-sakhi-light hover:shadow-xl hover:-translate-y-1"
        >
          Place Custom Order
        </button>
      </div>
    </form>
  );
};

export default CustomOrderForm;
