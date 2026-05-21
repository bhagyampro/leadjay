import React, { useState } from 'react';
import { TeamMember } from '../types';
import { initialTeamMembers } from '../data';
import { ShieldAlert, Trash2, Mail, UserPlus, Check, Sliders, Settings, ShieldCheck, RefreshCw } from 'lucide-react';

export default function TeamView() {
  const [team, setTeam] = useState<TeamMember[]>(initialTeamMembers);
  const [emailInput, setEmailInput] = useState<string>('');
  const [nameInput, setNameInput] = useState<string>('');
  const [roleInput, setRoleInput] = useState<'Admin' | 'Manager' | 'Member'>('Member');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const totalSeats = 20;
  const occupiedSeats = team.length;

  const handleInviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!emailInput.trim() || !nameInput.trim()) {
      setErrorMessage('Please specify full name and email address parameters.');
      return;
    }

    if (!emailInput.includes('@')) {
      setErrorMessage('Please specify a valid email address.');
      return;
    }

    if (team.some(member => member.email.toLowerCase() === emailInput.toLowerCase())) {
      setErrorMessage('A team member already lists this email address.');
      return;
    }

    const newMember: TeamMember = {
      id: `team-dyn-${Date.now()}`,
      name: nameInput,
      email: emailInput,
      role: roleInput,
      status: 'Pending',
      addedDate: new Date().toISOString().split('T')[0],
      avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'
    };

    setTeam([...team, newMember]);
    setNameInput('');
    setEmailInput('');
    setRoleInput('Member');
    alert(`📨 Invitation dispatched to ${emailInput} successfully!`);
  };

  const handleDeleteMember = (memberId: string) => {
    const matched = team.find(m => m.id === memberId);
    if (matched && matched.role === 'Admin') {
      alert('⚠️ For security reasons, you cannot delete the master Admin account in this workspace demo.');
      return;
    }

    if (window.confirm(`Are you sure you want to revoke workspace access for this member?`)) {
      setTeam(prev => prev.filter(m => m.id !== memberId));
    }
  };

  const handleResendInvite = (email: string) => {
    alert(`📨 Re-sending workspace security invite token to ${email}...`);
  };

  const toggleRole = (memberId: string, currentRole: 'Admin' | 'Manager' | 'Member') => {
    if (currentRole === 'Admin') return; // protect master

    const roles: ('Admin' | 'Manager' | 'Member')[] = ['Manager', 'Member'];
    const nextRole = roles[roles.indexOf(currentRole as any) === 0 ? 1 : 0];

    setTeam(prev => prev.map(m => {
      if (m.id === memberId) {
        return { ...m, role: nextRole };
      }
      return m;
    }));
  };

  return (
    <div id="team-view-layout" className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
      {/* Invite Member column left (5 columns) */}
      <div className="lg:col-span-5 space-y-6">
        {/* Seats progress tracker board */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Workspace Seats Occupied</h3>
            <span className="text-xs font-bold text-indigo-600 font-mono">
              {occupiedSeats} / {totalSeats} seats
            </span>
          </div>

          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
            <div
              className="bg-indigo-600 h-full rounded-full transition duration-300"
              style={{ width: `${(occupiedSeats / totalSeats) * 100}%` }}
            />
          </div>

          <p className="text-[10px] text-slate-450 font-medium leading-relaxed mt-3">
            Your current plan includes 20 concurrent team member registrations. Contact billing coordinators to adjust bulk quotas.
          </p>
        </div>

        {/* Invite Form */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-5 shadow-sm">
          <div className="pb-4 border-b border-slate-100">
            <h2 className="text-xs font-extrabold text-slate-800 tracking-wide uppercase flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-indigo-600" />
              <span>Invite New Member</span>
            </h2>
          </div>

          <form onSubmit={handleInviteMember} className="space-y-4">
            {errorMessage && (
              <div className="p-3 bg-rose-50 text-rose-600 text-xs border border-rose-100 rounded-xl flex items-center gap-2 leading-relaxed">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Name */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-450 font-bold uppercase tracking-wide">Full Name</label>
              <input
                type="text"
                placeholder="Jessica Smith"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 transition placeholder:text-slate-400"
              />
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-455 font-bold uppercase tracking-wide">Business Email</label>
              <input
                type="text"
                placeholder="jessica.smith@company.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 transition placeholder:text-slate-400"
              />
            </div>

            {/* Selection Role */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-455 font-bold uppercase tracking-wide">Workspace Security Role</label>
              <div className="grid grid-cols-3 gap-2">
                {['Admin', 'Manager', 'Member'].map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setRoleInput(role as any)}
                    className={`py-2 text-[10px] font-bold border rounded-lg transition text-center cursor-pointer ${roleInput === role ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100'}`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition cursor-pointer shadow-md shadow-indigo-50"
            >
              Dispatch Workspace Link
            </button>
          </form>
        </div>
      </div>

      {/* Directory database grid (7 columns) */}
      <div id="collaborators-directory" className="lg:col-span-7">
        <div className="bg-white border border-slate-202 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
            <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Active Workspace Registry</h2>
            <span className="text-[10px] text-slate-450 font-bold uppercase font-mono">
              Showing {team.length} Collaborators
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left divide-y divide-slate-100">
              <thead>
                <tr className="text-slate-455 font-bold uppercase tracking-wider font-mono">
                  <th className="pb-3">User Profile</th>
                  <th className="pb-3 text-center">User Role</th>
                  <th className="pb-3">Invitation Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
                {team.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50/50 transition animate-none">
                    <td className="py-4">
                      <div className="flex gap-3 items-center">
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          className="w-8.5 h-8.5 rounded-full object-cover border border-slate-100 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-800 text-xs truncate leading-none mb-1">{member.name}</p>
                          <p className="text-[10px] text-slate-450 truncate leading-none">{member.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 text-center">
                      <button
                        onClick={() => toggleRole(member.id, member.role)}
                        disabled={member.role === 'Admin'}
                        className={`text-[9px] font-bold border rounded-lg px-2.5 py-1 transition ${member.role === 'Admin' ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 cursor-pointer'}`}
                        title={member.role === 'Admin' ? 'Master security profile' : 'Click to redefine user permissions'}
                      >
                        {member.role}
                      </button>
                    </td>

                    <td className="py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold flex items-center w-fit gap-1 ${member.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${member.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        <span>{member.status}</span>
                      </span>
                    </td>

                    <td className="py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        {member.status === 'Pending' && (
                          <button
                            onClick={() => handleResendInvite(member.email)}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100 bg-slate-50 transition cursor-pointer"
                            title="Resend security link"
                          >
                            <RefreshCw className="w-3.5 h-3.5 animate-none" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteMember(member.id)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 hover:border-slate-300 bg-slate-50 transition cursor-pointer"
                          title="Revoke and delete member"
                        >
                          <Trash2 className="w-3.5 h-3.5 animate-none" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
