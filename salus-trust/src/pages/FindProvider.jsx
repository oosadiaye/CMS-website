import { useState, useEffect, useMemo } from 'react';
import { Search, MapPin, Phone, Clock, ChevronLeft, ChevronRight, Building2 } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import SEO from '../components/SEO';
import api from '../services/api';

const staticProviders = [
  {
    id: 1,
    name: 'St. Nicholas Hospital',
    type: 'Hospital',
    specialty: 'General & Emergency Medicine',
    address: '57 Campbell Street, Lagos Island, Lagos',
    state: 'Lagos',
    phone: '+234 1 460 2349',
    hours: 'Open 24/7',
    inNetwork: true,
  },
  {
    id: 2,
    name: 'Reddington Hospital',
    type: 'Hospital',
    specialty: 'Cardiology & Internal Medicine',
    address: '12 Idowu Martins Street, Victoria Island, Lagos',
    state: 'Lagos',
    phone: '+234 1 271 0479',
    hours: 'Open 24/7',
    inNetwork: true,
  },
  {
    id: 3,
    name: 'EKO Hospital',
    type: 'Hospital',
    specialty: 'Surgery & Emergency Care',
    address: '31 Mobolaji Bank Anthony Way, Ikeja, Lagos',
    state: 'Lagos',
    phone: '+234 1 291 6700',
    hours: 'Open 24/7',
    inNetwork: true,
  },
  {
    id: 4,
    name: 'Lagoon Hospital',
    type: 'Hospital',
    specialty: 'Pediatrics & Obstetrics',
    address: '9 Ireti Drive, Ikoyi, Lagos',
    state: 'Lagos',
    phone: '+234 1 271 4871',
    hours: 'Open 24/7',
    inNetwork: true,
  },
  {
    id: 5,
    name: 'Sacred Heart Hospital',
    type: 'Hospital',
    specialty: 'General Medicine & Maternity',
    address: '4 Aroloya Street, Lagos Island, Lagos',
    state: 'Lagos',
    phone: '+234 803 345 6712',
    hours: 'Open 24/7',
    inNetwork: true,
  },
  {
    id: 6,
    name: 'Olive Branch Clinic',
    type: 'Clinic',
    specialty: 'Primary Care & Pediatrics',
    address: '18 Admiralty Way, Lekki Phase 1, Lagos',
    state: 'Lagos',
    phone: '+234 812 445 9023',
    hours: '8:00 AM – 6:00 PM',
    inNetwork: true,
  },
  {
    id: 7,
    name: 'Lifecare Family Clinic',
    type: 'Clinic',
    specialty: 'Family Medicine & Wellness',
    address: '5 Allen Avenue, Ikeja, Lagos',
    state: 'Lagos',
    phone: '+234 809 721 3300',
    hours: '8:00 AM – 7:00 PM',
    inNetwork: true,
  },
  {
    id: 8,
    name: 'Crystal Specialist Clinic',
    type: 'Clinic',
    specialty: 'Dental & Ophthalmology',
    address: '22 Toyin Street, Ikeja, Lagos',
    state: 'Lagos',
    phone: '+234 814 330 5567',
    hours: '9:00 AM – 5:00 PM',
    inNetwork: true,
  },
  {
    id: 9,
    name: 'Mainland Specialist Clinic',
    type: 'Clinic',
    specialty: 'Dermatology & General Practice',
    address: '47 Herbert Macaulay Way, Yaba, Lagos',
    state: 'Lagos',
    phone: '+234 805 612 3344',
    hours: '8:00 AM – 6:00 PM',
    inNetwork: true,
  },
  {
    id: 10,
    name: 'HealthPlus Pharmacy',
    type: 'Pharmacy',
    specialty: 'Retail Pharmacy & Vaccines',
    address: 'The Palms Shopping Mall, Lekki, Lagos',
    state: 'Lagos',
    phone: '+234 1 460 1179',
    hours: '9:00 AM – 9:00 PM',
    inNetwork: true,
  },
  {
    id: 11,
    name: 'MedPlus Pharmacy',
    type: 'Pharmacy',
    specialty: 'Retail Pharmacy & Health Products',
    address: '14 Awolowo Road, Ikoyi, Lagos',
    state: 'Lagos',
    phone: '+234 1 271 0033',
    hours: '8:00 AM – 8:00 PM',
    inNetwork: true,
  },
  {
    id: 12,
    name: 'Alpha Pharmacy',
    type: 'Pharmacy',
    specialty: 'Compounding & Retail Pharmacy',
    address: '3 Broad Street, Lagos Island, Lagos',
    state: 'Lagos',
    phone: '+234 803 455 1100',
    hours: '8:30 AM – 7:00 PM',
    inNetwork: true,
  },
  {
    id: 13,
    name: 'Babcock University Teaching Hospital',
    type: 'Hospital',
    specialty: 'General & Specialist Care',
    address: 'Ilishan-Remo, Ogun State',
    state: 'Ogun',
    phone: '+234 803 450 2910',
    hours: 'Open 24/7',
    inNetwork: true,
  },
  {
    id: 14,
    name: 'Federal Medical Centre Abeokuta',
    type: 'Hospital',
    specialty: 'General Medicine & Surgery',
    address: 'Idi-Aba, Abeokuta, Ogun State',
    state: 'Ogun',
    phone: '+234 803 391 7720',
    hours: 'Open 24/7',
    inNetwork: true,
  },
  {
    id: 15,
    name: 'Vine Branch Medical Centre',
    type: 'Clinic',
    specialty: 'Primary Care & Diagnostics',
    address: '10 Ring Road, Ibadan, Oyo State',
    state: 'Oyo',
    phone: '+234 811 234 5678',
    hours: '8:00 AM – 6:00 PM',
    inNetwork: true,
  },
  {
    id: 16,
    name: 'Jokof Pharmacy',
    type: 'Pharmacy',
    specialty: 'Retail Pharmacy & Supplies',
    address: '8 MKO Abiola Way, Abeokuta, Ogun State',
    state: 'Ogun',
    phone: '+234 806 789 4455',
    hours: '8:00 AM – 7:00 PM',
    inNetwork: true,
  },
];

const SPECIALTIES = [
  'All Specialties',
  'General Medicine',
  'Cardiology',
  'Pediatrics',
  'Surgery',
  'Dental',
  'Dermatology',
  'Family Medicine',
  'Pharmacy',
  'Diagnostics',
];
const PER_PAGE = 6;

const defaultBadgeColors = [
  'bg-primary-100 text-primary-700',
  'bg-accent-100 text-accent-600',
  'bg-secondary-100 text-secondary-600',
];

const typeBadgeClasses = {
  Hospital: 'bg-primary-100 text-primary-700',
  Clinic: 'bg-accent-100 text-accent-600',
  Pharmacy: 'bg-secondary-100 text-secondary-600',
};

const typeActionLabel = {
  Hospital: 'Book Appointment',
  Clinic: 'Book Appointment',
  Pharmacy: 'Refill Prescription',
};

export default function FindProvider() {
  const [providerList, setProviderList] = useState(staticProviders);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');
  const [activeTab, setActiveTab] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    api.getProviders()
      .then((data) => {
        if (data && data.length > 0) {
          setProviderList(
            data.map((p) => ({
              id: p.id,
              name: p.name,
              type: p.type,
              specialty: p.specialty,
              address: p.address,
              state: p.state,
              phone: p.phone,
              hours: p.hours,
              inNetwork: p.in_network !== false,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const states = useMemo(() => {
    const unique = [...new Set(providerList.map((p) => p.state))].sort();
    return ['All States', ...unique];
  }, [providerList]);

  const types = useMemo(() => {
    const unique = [...new Set(providerList.map((p) => p.type))].sort();
    return ['All', ...unique];
  }, [providerList]);

  const filtered = useMemo(() => {
    return providerList.filter((p) => {
      const matchesSearch =
        !searchTerm ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.specialty.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesState = selectedState === 'All States' || p.state === selectedState;

      const matchesSpecialty =
        selectedSpecialty === 'All Specialties' ||
        p.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());

      const matchesTab = activeTab === 'All' || p.type === activeTab;

      return matchesSearch && matchesState && matchesSpecialty && matchesTab;
    });
  }, [searchTerm, selectedState, selectedSpecialty, activeTab]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const changeTab = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const changeFilter = (setter) => (e) => {
    setter(e.target.value);
    setCurrentPage(1);
  };

  return (
    <>
      <SEO
        title="Find a Healthcare Provider"
        description="Search for hospitals, clinics, and pharmacies in the Salus Trust HMO healthcare provider network across Nigeria. Find accredited providers near you."
        canonical="/find-provider"
      />
      <PageHero
        title="Find a Provider"
        subtitle="Search for hospitals, clinics, and pharmacies in our trusted healthcare network across Nigeria."
        bgImage="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80"
      />
      <Breadcrumb items={[{ label: 'Find a Provider' }]} />

      {/* Search & Filters */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-10">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Provider Directory
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Search Our Network
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Find doctors, hospitals, clinics, and pharmacies in your area. All listed providers are
              verified members of the Salus Trust HMO network.
            </p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="bg-slate-50 rounded-2xl p-4 md:p-6 border border-slate-100 mb-8">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name, specialty, or hospital"
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-all bg-white"
                />
              </div>
              <button type="submit" className="btn-primary text-sm whitespace-nowrap">
                <Search size={16} />
                Search
              </button>
            </div>

            {/* Filter Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
              <select
                value={selectedState}
                onChange={changeFilter(setSelectedState)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm bg-white"
              >
                {states.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={selectedSpecialty}
                onChange={changeFilter(setSelectedSpecialty)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm bg-white"
              >
                {SPECIALTIES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={activeTab}
                onChange={(e) => changeTab(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm bg-white sm:hidden"
              >
                {types.map((t) => (
                  <option key={t} value={t}>{t === 'All' ? 'All Types' : t + 's'}</option>
                ))}
              </select>
            </div>
          </form>

          {/* Tabs (desktop) */}
          <div className="hidden sm:flex gap-1 border-b border-slate-200 mb-8">
            {types.map((tab) => (
              <button
                key={tab}
                onClick={() => changeTab(tab)}
                className={`px-5 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === tab
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab === 'All' ? 'All Results' : tab + 's'}
              </button>
            ))}
            <span className="ml-auto text-sm text-slate-400 self-center">
              {filtered.length} provider{filtered.length !== 1 ? 's' : ''} found
            </span>
          </div>

          {/* Results Count (mobile) */}
          <p className="sm:hidden text-sm text-slate-500 mb-4">
            {filtered.length} provider{filtered.length !== 1 ? 's' : ''} found
          </p>

          {/* Provider Cards */}
          {paginated.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map((provider) => (
                <div
                  key={provider.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-lg transition-all overflow-hidden flex flex-col"
                >
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-primary-50 to-slate-50 px-6 pt-5 pb-4">
                    <div className="flex gap-2 mb-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeBadgeClasses[provider.type] || defaultBadgeColors[types.indexOf(provider.type) % defaultBadgeColors.length]}`}>
                        {provider.type.toUpperCase()}
                      </span>
                      {provider.inNetwork && (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent-100 text-accent-600">
                          IN-NETWORK
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">{provider.name}</h3>
                    <p className="text-sm text-primary-600 font-medium">{provider.specialty}</p>
                  </div>

                  {/* Card Body */}
                  <div className="px-6 py-4 flex-1 space-y-3">
                    <div className="flex gap-2.5 text-sm text-slate-600">
                      <MapPin size={16} className="text-secondary-500 shrink-0 mt-0.5" />
                      <span>{provider.address}</span>
                    </div>
                    <div className="flex gap-2.5 text-sm text-slate-600">
                      <Phone size={16} className="text-secondary-500 shrink-0" />
                      <a href={`tel:${provider.phone.replace(/\s/g, '')}`} className="hover:text-primary-600 transition-colors">
                        {provider.phone}
                      </a>
                    </div>
                    <div className="flex gap-2.5 text-sm text-slate-600">
                      <Clock size={16} className="text-secondary-500 shrink-0" />
                      <span>{provider.hours}</span>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 pb-5">
                    <button className="w-full py-2.5 text-sm font-semibold rounded-lg border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white transition-all">
                      {typeActionLabel[provider.type] || 'View Details'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Building2 size={48} className="text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-700 mb-2">No providers found</h3>
              <p className="text-sm text-slate-500">
                Try adjusting your search or filters to find providers in our network.
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-primary-600 text-white'
                      : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      <CTASection
        headline="Can't Find Your Provider?"
        subtext="Contact our team and we'll help you locate a healthcare provider in your area or add your preferred provider to our network."
        ctaText="Contact Us"
        ctaLink="/contact"
        secondaryCta="View Our Plans"
        secondaryLink="/plans/individual"
        variant="gradient"
      />
    </>
  );
}
