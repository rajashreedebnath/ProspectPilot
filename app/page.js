'use client';

import Header from './components/ui/Header';
import Sidebar from './components/ui/Sidebar';
import LeadForm from './components/lead-gen/LeadForm';
import LeadPreview from './components/lead-gen/LeadPreview';
import CallCampaign from './components/campaigns/CallCampaign';
import EmailCampaign from './components/campaigns/EmailCampaign';
import { dummyLeads } from './data/dummyData';
import { useState } from 'react';
import MetricCard from './components/dashboard/MetricCard';
import {
  UsersIcon,
  EnvelopeIcon,
  PhoneIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

export default function Home() {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({
    totalLeads: 0,
    emailsSent: 0,
    callsMade: 0,
  });

  const handleGenerateLeads = (data) => {
    // Simulate API call delay
    setTimeout(() => {
      setLeads(dummyLeads);
      setStats(prev => ({ ...prev, totalLeads: dummyLeads.length }));
    }, 1000);
  };

  const handleSendEmail = () => {
    setStats(prev => ({ ...prev, emailsSent: prev.emailsSent + 1 }));
    // Email sending logic would go here
  };

  const handleMakeCall = () => {
    setStats(prev => ({ ...prev, callsMade: prev.callsMade + 1 }));
    // Call logic would go here
  };

  return (
    <>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <Sidebar />
          <div className="flex-1">
            {/* Dashboard Metrics */}
            <section className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Dashboard Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <MetricCard
                  title="Leads Generated"
                  value="1,248"
                  change={12}
                  icon={UsersIcon}
                  color="purple"
                />
                <MetricCard
                  title="Emails Sent"
                  value="842"
                  change={8.5}
                  icon={EnvelopeIcon}
                  color="blue"
                />
                <MetricCard
                  title="Calls Made"
                  value="312"
                  change={-3.2}
                  icon={PhoneIcon}
                  color="green"
                />
                <MetricCard
                  title="Conversion Rate"
                  value="5.8%"
                  change={0.6}
                  icon={ChartBarIcon}
                  color="yellow"
                />
              </div>
            </section>

            {/* Lead Generation Section */}
            <section id="lead-generation" className="mb-6">
              <LeadForm onGenerate={handleGenerateLeads} />
              {leads.length > 0 && <LeadPreview leads={leads} />}
            </section>

            {/* Email Campaign Section */}
            <section id="email-campaigns" className="mb-6">
              <EmailCampaign
                leadCount={leads.length}
                onSend={handleSendEmail}
              />
            </section>

            {/* Call Campaign Section */}
            <section id="call-campaigns" className="mb-6">
              <CallCampaign
                onCall={handleMakeCall}
              />
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
